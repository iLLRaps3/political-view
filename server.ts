import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  normalizeLegislatorEntry,
  parseSenateRollCallDetailXml,
  parseSenateVoteMenuXml,
  type ArchiveLegislator,
  type RawLegislatorEntry,
} from './src/utils/govArchiveParsers.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

interface CacheEntry<T> {
  expiresAt: number;
  data: T;
}

const cache = new Map<string, CacheEntry<unknown>>();

function getCached<T>(key: string): T | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    cache.delete(key);
    return null;
  }
  return hit.data as T;
}

function setCached<T>(key: string, data: T, ttlMs: number): T {
  cache.set(key, { expiresAt: Date.now() + ttlMs, data });
  return data;
}

const VALID_PRESIDENTS = new Set([
  'all',
  'donald-trump',
  'joe-biden',
  'barack-obama',
  'george-w-bush',
  'bill-clinton',
]);

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 8000): Promise<T> {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'CivicLedger/1.0 (Non-Partisan Public Archive)' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`Upstream HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

async function fetchTextWithTimeout(url: string, timeoutMs = 8000): Promise<string> {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'CivicLedger/1.0 (Non-Partisan Public Archive)' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`Upstream HTTP ${res.status}`);
  }
  return await res.text();
}

async function loadSenateMenu(congress: number, session: number, bypassCache = false) {
  const key = `senate-menu:${congress}:${session}`;
  if (!bypassCache) {
    const hit = getCached<ReturnType<typeof parseSenateVoteMenuXml>>(key);
    if (hit) return hit;
  }
  const url = `https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_${congress}_${session}.xml`;
  const xml = await fetchTextWithTimeout(url);
  const parsed = parseSenateVoteMenuXml(xml, congress, session);
  const ttl = congress >= 119 ? 15 * 60 * 1000 : 24 * 60 * 60 * 1000;
  return setCached(key, parsed, ttl);
}

interface FederalRegisterDoc {
  title: string;
  publication_date: string;
  signing_date: string | null;
  document_number: string;
  executive_order_number: string | null;
  abstract: string | null;
  html_url: string;
  pdf_url: string;
  president?: { identifier?: string; name?: string };
}

interface FederalRegisterResponse {
  count: number;
  total_pages: number;
  results: FederalRegisterDoc[];
}

async function loadExecutiveOrders(
  president: string,
  query: string,
  page: number,
  perPage = 15,
  bypassCache = false,
) {
  const safePresident = VALID_PRESIDENTS.has(president) ? president : 'all';
  const safePage = Math.max(1, Math.min(100, page));
  const safePerPage = Math.max(1, Math.min(30, perPage));
  const safeQuery = query.trim().slice(0, 120);
  const key = `fr:${safePresident}:${safeQuery}:${safePage}:${safePerPage}`;

  if (!bypassCache) {
    const hit = getCached<FederalRegisterResponse>(key);
    if (hit) return hit;
  }

  const params = new URLSearchParams();
  params.set('per_page', String(safePerPage));
  params.set('page', String(safePage));
  params.append('conditions[presidential_document_type][]', 'executive_order');
  if (safePresident !== 'all') {
    params.append('conditions[president][]', safePresident);
  }
  if (safeQuery.length > 0) {
    params.set('conditions[term]', safeQuery);
  }
  for (const field of [
    'title',
    'publication_date',
    'signing_date',
    'document_number',
    'executive_order_number',
    'abstract',
    'html_url',
    'pdf_url',
    'president',
  ]) {
    params.append('fields[]', field);
  }

  const url = `https://www.federalregister.gov/api/v1/documents.json?${params.toString()}`;
  const data = await fetchJsonWithTimeout<FederalRegisterResponse>(url);
  return setCached(key, data, 15 * 60 * 1000);
}

async function loadLegislatorsDataset(scope: 'current' | 'historical' | 'all', bypassCache = false) {
  const result: ArchiveLegislator[] = [];

  if (scope === 'current' || scope === 'all') {
    const key = 'legislators:current';
    let current = bypassCache ? null : getCached<ArchiveLegislator[]>(key);
    if (!current) {
      const raw = await fetchJsonWithTimeout<RawLegislatorEntry[]>(
        'https://unitedstates.github.io/congress-legislators/legislators-current.json',
        10000,
      );
      current = raw
        .map((item) => normalizeLegislatorEntry(item, true))
        .filter((x): x is ArchiveLegislator => x !== null);
      setCached(key, current, 60 * 60 * 1000);
    }
    result.push(...current);
  }

  if (scope === 'historical' || scope === 'all') {
    const key = 'legislators:historical';
    let historical = bypassCache ? null : getCached<ArchiveLegislator[]>(key);
    if (!historical) {
      const raw = await fetchJsonWithTimeout<RawLegislatorEntry[]>(
        'https://unitedstates.github.io/congress-legislators/legislators-historical.json',
        12000,
      );
      historical = raw
        .map((item) => normalizeLegislatorEntry(item, false))
        .filter((x): x is ArchiveLegislator => x !== null)
        .sort((a, b) => b.lastYear - a.lastYear);
      setCached(key, historical, 24 * 60 * 60 * 1000);
    }
    result.push(...historical);
  }

  return result;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/live/overview', async (req, res) => {
    const refresh = req.query.refresh === '1';
    try {
      const [senateResult, eoResult] = await Promise.allSettled([
        loadSenateMenu(119, 2, refresh),
        loadExecutiveOrders('all', '', 1, 6, refresh),
      ]);

      const senate = senateResult.status === 'fulfilled' ? senateResult.value : null;
      const executiveOrders = eoResult.status === 'fulfilled' ? eoResult.value : null;

      res.json({
        syncedAt: new Date().toISOString(),
        latestSenateDate: senate?.votes[0]?.voteDate ?? null,
        latestSenateCongress: senate ? `${senate.congress}th Congress (${senate.congressYear})` : '119th Congress',
        recentSenateVotes: senate ? senate.votes.slice(0, 6) : [],
        latestExecutiveOrderDate: executiveOrders?.results[0]?.publication_date ?? null,
        totalExecutiveOrdersAvailable: executiveOrders?.count ?? null,
        recentExecutiveOrders: executiveOrders ? executiveOrders.results.slice(0, 6) : [],
        sources: ['Senate.gov Legislative Information System', 'FederalRegister.gov', 'Congress-Legislators Archive'],
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Unable to reach federal archive endpoints.',
      });
    }
  });

  app.get('/api/live/senate-votes', async (req, res) => {
    const congress = Number.parseInt(String(req.query.congress ?? '119'), 10);
    const session = Number.parseInt(String(req.query.session ?? '2'), 10);
    const query = String(req.query.q ?? '').trim().toLowerCase();
    const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
    const refresh = req.query.refresh === '1';

    if (!Number.isInteger(congress) || congress < 101 || congress > 120) {
      res.status(400).json({ error: 'Congress must be between 101 and 120.' });
      return;
    }
    if (session !== 1 && session !== 2) {
      res.status(400).json({ error: 'Session must be 1 or 2.' });
      return;
    }

    try {
      const menu = await loadSenateMenu(congress, session, refresh);
      const filtered = query
        ? menu.votes.filter((v) =>
            `${v.issue} ${v.title} ${v.question} ${v.result} ${v.voteDate}`
              .toLowerCase()
              .includes(query),
          )
        : menu.votes;

      const perPage = 20;
      const total = filtered.length;
      const start = (page - 1) * perPage;
      const items = filtered.slice(start, start + perPage);

      res.json({
        congress: menu.congress,
        session: menu.session,
        congressYear: menu.congressYear,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / perPage)),
        votes: items,
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Failed to fetch Senate.gov roll-call feed.',
      });
    }
  });

  app.get('/api/live/senate-vote-detail', async (req, res) => {
    const congress = Number.parseInt(String(req.query.congress ?? ''), 10);
    const session = Number.parseInt(String(req.query.session ?? ''), 10);
    const rawVote = String(req.query.voteNumber ?? '').trim();

    if (!Number.isInteger(congress) || congress < 101 || congress > 120) {
      res.status(400).json({ error: 'Invalid congress parameter.' });
      return;
    }
    if (session !== 1 && session !== 2) {
      res.status(400).json({ error: 'Invalid session parameter.' });
      return;
    }
    if (!/^\d{1,5}$/.test(rawVote)) {
      res.status(400).json({ error: 'Invalid voteNumber parameter.' });
      return;
    }

    const padded = rawVote.padStart(5, '0');
    const cacheKey = `senate-detail:${congress}:${session}:${padded}`;
    const cached = getCached(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      const url = `https://www.senate.gov/legislative/LIS/roll_call_votes/vote${congress}${session}/vote_${congress}_${session}_${padded}.xml`;
      const xml = await fetchTextWithTimeout(url);
      const detail = parseSenateRollCallDetailXml(xml, congress, session, rawVote);
      const ttl = congress >= 119 ? 15 * 60 * 1000 : 24 * 60 * 60 * 1000;
      res.json(setCached(cacheKey, detail, ttl));
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Failed to load Senate roll-call breakdown.',
      });
    }
  });

  app.get('/api/live/executive-orders', async (req, res) => {
    const president = String(req.query.president ?? 'all');
    const query = String(req.query.q ?? '');
    const page = Number.parseInt(String(req.query.page ?? '1'), 10) || 1;
    const refresh = req.query.refresh === '1';

    try {
      const data = await loadExecutiveOrders(president, query, page, 15, refresh);
      res.json({
        count: data.count,
        page: Math.max(1, page),
        totalPages: data.total_pages,
        orders: data.results,
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Failed to load FederalRegister.gov archive.',
      });
    }
  });

  app.get('/api/live/legislators', async (req, res) => {
    const scopeRaw = String(req.query.scope ?? 'current');
    const scope: 'current' | 'historical' | 'all' =
      scopeRaw === 'historical' || scopeRaw === 'all' ? scopeRaw : 'current';
    const party = String(req.query.party ?? 'all').toLowerCase();
    const chamber = String(req.query.chamber ?? 'all').toLowerCase();
    const state = String(req.query.state ?? 'all').toUpperCase();
    const query = String(req.query.q ?? '').trim().toLowerCase();
    const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
    const refresh = req.query.refresh === '1';

    try {
      const list = await loadLegislatorsDataset(scope, refresh);
      const filtered = list.filter((item) => {
        if (party !== 'all') {
          if (party === 'democratic' && !item.party.toLowerCase().includes('democrat')) return false;
          if (party === 'republican' && !item.party.toLowerCase().includes('republican')) return false;
          if (
            party === 'independent' &&
            (item.party.toLowerCase().includes('democrat') || item.party.toLowerCase().includes('republican'))
          ) {
            return false;
          }
        }
        if (chamber === 'senate' && item.chamber !== 'Senate') return false;
        if (chamber === 'house' && item.chamber !== 'House') return false;
        if (state !== 'ALL' && item.state !== state) return false;
        if (query.length > 0) {
          const text = `${item.fullName} ${item.nickname ?? ''} ${item.state} ${item.party} ${item.chamber} ${item.bioguideId}`.toLowerCase();
          if (!text.includes(query)) return false;
        }
        return true;
      });

      const perPage = 24;
      const total = filtered.length;
      const start = (page - 1) * perPage;

      res.json({
        scope,
        total,
        page,
        totalPages: Math.max(1, Math.ceil(total / perPage)),
        legislators: filtered.slice(start, start + perPage),
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Failed to load Congressional directory archive.',
      });
    }
  });

  app.get('/api/live/politician-feed', async (req, res) => {
    const name = String(req.query.name ?? '').trim();
    const chamber = String(req.query.chamber ?? '').trim();
    const stateCode = String(req.query.stateCode ?? '').trim().toUpperCase();
    const id = String(req.query.id ?? '').trim();
    if (!name) {
      res.status(400).json({ error: 'Name query parameter is required.' });
      return;
    }

    try {
      const presidentSlug =
        id === 'donald-trump' ? 'donald-trump' : id === 'joe-biden' ? 'joe-biden' : null;

      const [ordersRes, senateRes, legislatorsRes] = await Promise.allSettled([
        presidentSlug
          ? loadExecutiveOrders(presidentSlug, '', 1, 6)
          : Promise.resolve(null),
        chamber === 'Senate' ? loadSenateMenu(119, 2) : Promise.resolve(null),
        loadLegislatorsDataset('all'),
      ]);

      const orders =
        ordersRes.status === 'fulfilled' && ordersRes.value ? ordersRes.value.results : [];
      const senateVotes =
        senateRes.status === 'fulfilled' && senateRes.value ? senateRes.value.votes.slice(0, 6) : [];
      const normalizedTarget = name.toLowerCase().replace(/\s+j\.\s+/g, ' ');
      const matchedLegislator =
        legislatorsRes.status === 'fulfilled'
          ? legislatorsRes.value.find((l) => {
              const lowerName = name.toLowerCase();
              const nickFull = l.nickname ? `${l.nickname} ${l.lastName}`.toLowerCase() : '';
              if (
                l.fullName.toLowerCase() === lowerName ||
                l.fullName.toLowerCase() === normalizedTarget ||
                (nickFull && nickFull === lowerName)
              ) {
                return true;
              }
              if (
                lowerName.includes(l.lastName.toLowerCase()) &&
                (lowerName.includes(l.firstName.toLowerCase()) ||
                  (l.nickname && lowerName.includes(l.nickname.toLowerCase())))
              ) {
                return true;
              }
              if (stateCode && l.state === stateCode && lowerName.endsWith(l.lastName.toLowerCase())) {
                return true;
              }
              return false;
            }) ?? null
          : null;

      res.json({
        syncedAt: new Date().toISOString(),
        executiveOrders: orders,
        recentSenateVotes: senateVotes,
        congressHistory: matchedLegislator,
      });
    } catch (error) {
      res.status(502).json({
        error: error instanceof Error ? error.message : 'Failed to fetch live record feed.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CivicLedger server listening on http://localhost:${PORT}`);
  });
}

startServer();

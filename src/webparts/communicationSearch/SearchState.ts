import type { Criteria } from './CommunicationService';
/** Parse shareable search state without accepting malformed or unsupported values. */
export function readSearchState(search: string): Partial<Criteria> {
  const p = new URLSearchParams(search);
  const q = p.get('q') || '';
  if (q.length > 1024 || Array.from(q).some(ch => ch.charCodeAt(0) < 32 || ch.charCodeAt(0) === 127)) throw new Error('Invalid shared search.');
  const mode = p.get('mode') || 'terms';
  if (mode !== 'terms' && mode !== 'phrase') throw new Error('Invalid shared search mode.');
  const from = p.get('from') || ''; const to = p.get('to') || '';
  for (const value of [from,to]) if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid shared search date.');
  const direction = p.get('direction') || ''; const type = p.get('type') || '';
  if (direction && ['Incoming','Outgoing','Internal'].indexOf(direction) < 0) throw new Error('Invalid shared direction.');
  if (type && ['Email','Meeting Minutes','Correspondence','Other'].indexOf(type) < 0) throw new Error('Invalid shared type.');
  const sort = p.get('sort'); if (sort && ['newest','oldest','relevance'].indexOf(sort)<0) throw new Error('Invalid shared sort.');
  return {text:q, mode:mode as Criteria['mode'], from, to, direction, type, ...(sort ? {sort:sort as Criteria['sort']} : {}), page:0};
}
/** Encode only user-entered search parameters, preserving other page parameters. */
export function writeSearchState(search: string, c: Criteria): string {
  const p = new URLSearchParams(search);
  for (const k of ['q','mode','investorId','from','to','direction','type','sort']) p.delete(k);
  if (c.text) p.set('q',c.text); if (c.mode !== 'terms') p.set('mode',c.mode);
  if (c.investor) p.set('investorId',String(c.investor.id));
  if (c.from) p.set('from',c.from); if (c.to) p.set('to',c.to);
  if (c.direction) p.set('direction',c.direction); if (c.type) p.set('type',c.type);
  if (c.sort !== 'newest') p.set('sort',c.sort);
  return p.toString();
}

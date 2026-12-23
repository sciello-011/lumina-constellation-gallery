import data from '../data/constellations.json';
import type { Constellation } from '../types/constellation';
export const all = data as Constellation[];
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
export const search = (q: string, list = all) =>
  list.filter(c => [c.name, c.english_name].some(v => plain(v).includes(plain(q))));

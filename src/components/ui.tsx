import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { House, Search } from 'lucide-react';
import { search } from '../utils/data';
import Illustration from './Illustration';
import type { Constellation } from '../types/constellation';

export function SearchBar() {
  const [q, setQ] = useState(''), [i, setI] = useState(0), [open, setOpen] = useState(false);
  const go = useNavigate();
  const hits = q.trim() ? search(q).slice(0, 6) : [];
  const pick = (c?: Constellation) => { if (c) { setOpen(false); setQ(''); go(`/constellation/${c.id}`); } };
  const show = open && !!q.trim();
  return <div className="search">
    <input role="combobox" aria-label="Search a constellation" aria-expanded={show} aria-controls="hits"
      aria-activedescendant={show && hits[i] ? hits[i].id : undefined}
      placeholder="Search a constellation" value={q}
      onChange={e => { setQ(e.target.value); setI(0); setOpen(true); }}
      onBlur={() => setOpen(false)}
      onKeyDown={e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); setI(Math.min(i + 1, hits.length - 1)); }
        if (e.key === 'ArrowUp') { e.preventDefault(); setI(Math.max(i - 1, 0)); }
        if (e.key === 'Enter') pick(hits[i]);
        if (e.key === 'Escape') setOpen(false);
      }} />
    <button aria-label="Search" onClick={() => pick(hits[i])}><Search size={20} strokeWidth={1.2} /></button>
    {show && <ul id="hits" role="listbox">
      {hits.map((c, n) => <li key={c.id} id={c.id} role="option" aria-selected={n === i}
        onMouseDown={e => { e.preventDefault(); pick(c); }}>{c.name} <small>{c.english_name}</small></li>)}
      {!hits.length && <li>No constellations match “{q}”.</li>}
    </ul>}
  </div>;
}
const Mark = () => <img src="/logo.svg" width={34} height={54} alt="" aria-hidden="true" />;

export const Navbar = ({ withSearch }: { withSearch?: boolean }) => <nav>
  <Link to="/" className="brand"><Mark />LUMINA</Link>
  {withSearch && <SearchBar />}
  <Link to="/home" aria-label="Home" className="home"><House size={40} strokeWidth={0.7} /></Link>
</nav>;

export { Illustration };

export const Card = ({ c }: { c: Constellation }) => <article>
  <h2>{c.name}</h2>
  <Illustration c={c} />
  <p>{c.description || c.english_name}</p>
  <Link className="btn" to={`/constellation/${c.id}`} aria-label={`View ${c.name}`}>View</Link>
</article>;

export const Lines = () => <>{['left', 'right'].map(s =>
  <svg key={s} className={`lines ${s}`} viewBox="0 0 310 200" aria-hidden>
    <path d="M5 15L96 185L223 155L285 183" fill="none" stroke="#fff" />
    {[[5, 15], [96, 185], [223, 155], [285, 183]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" />)}
  </svg>)}</>;

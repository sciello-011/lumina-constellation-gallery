import { useState } from 'react';
import { Navbar } from '../components/ui';
import { search } from '../utils/data';
import Grid from '../components/Grid';
import { useTitle } from '../utils/useTitle';

function Explore() {
  useTitle('Explore');
  const [q, setQ] = useState(''), [h, setH] = useState(''), [s, setS] = useState(''), [dir, setDir] = useState(1);
  const list = search(q).filter(c => (!h || c.hemisphere === h) && (!s || c.season === s))
    .sort((a, b) => dir * a.name.localeCompare(b.name));
  const select = (label: string, v: string, set: (v: string) => void, opts: string[]) =>
    <select aria-label={label} value={v} onChange={e => set(e.target.value)}>
      <option value="">{label}: all</option>{opts.map(o => <option key={o}>{o}</option>)}</select>;
  return <><Navbar withSearch /><main>
    <h1 className="title">All constellations</h1>
    <div className="filters">
      <input aria-label="Filter by name" placeholder="Filter by name" value={q} onChange={e => setQ(e.target.value)} />
      {select('Hemisphere', h, setH, ['Northern', 'Southern', 'Both'])}
      {select('Season', s, setS, ['Spring', 'Summer', 'Autumn', 'Winter'])}
      <button onClick={() => setDir(-dir)}>Sorted {dir > 0 ? 'A–Z' : 'Z–A'}</button>
    </div>
    <p className="center" role="status">{list.length} shown.{s && ' Seasons are for northern-hemisphere evenings.'}</p>
    {list.length ? <Grid list={list} /> : <p className="center">No matches. Clear a filter or try another name.</p>}
  </main></>;
}
export default Explore;

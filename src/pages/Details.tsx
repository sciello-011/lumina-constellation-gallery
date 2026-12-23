import { Link, useNavigate, useParams } from 'react-router-dom';
import { Illustration, Navbar } from '../components/ui';
import { all } from '../utils/data';
import stars from '../data/stars.json';
import type { Star } from '../types/constellation';
import NotFound from './NotFound';
import Grid from '../components/Grid';
import { useTitle } from '../utils/useTitle';

function Details() {
  const { id } = useParams(), go = useNavigate();
  const c = all.find(x => x.id === id);
  useTitle(c?.name ?? 'Not found', c && (c.description || `${c.name}, ${c.english_name}: stars, season and hemisphere.`));
  if (!c) return <NotFound />;
  const i = all.indexOf(c);
  const related = [...all.slice(i + 1), ...all.slice(0, i)]
    .sort((a, b) => Number(!!c.season && b.season === c.season) - Number(!!c.season && a.season === c.season)).slice(0, 3);
  const info = [['History', c.history], ['Mythology', c.mythology], ['Main stars', c.main_stars.join(', ')],
    ['Hemisphere', c.hemisphere], ['Best viewing season (northern)', c.season]];
  return <><Navbar withSearch /><main key={c.id}>
    <div className="detail">
      <div className="figure"><Illustration c={c} /></div>
      <div>
        {c.season && <span className="pill">{c.season} sky</span>}
        <h1>{c.name}</h1><p>{c.english_name}</p><hr />
        <h3>Description</h3><p>{c.description || 'Detailed information has not been verified and added yet.'}</p>
        {info.map(([k, v]) => v && <section key={k}><h3>{k}</h3><p>{v}</p></section>)}
        <h3>Stars in the figure</h3>
        <div className="scroll"><table><thead><tr><th>Star</th><th>RA</th><th>Dec</th><th>Mag</th></tr></thead>
          <tbody>{(stars as Star[]).filter(s => s.constellation_id === c.id).map(s =>
            <tr key={s.id}><td>{s.name}</td><td>{s.ra}</td><td>{s.dec}</td><td>{s.magnitude}</td></tr>)}</tbody></table></div>
        {c.facts.map(f => <div key={f} className="fact"><h3>Star fact</h3><p>{f}</p></div>)}
        <p className="right"><Link className="btn" to="/explore">Explore more</Link></p>
      </div>
    </div>
  </main></>;
}
export default Details;

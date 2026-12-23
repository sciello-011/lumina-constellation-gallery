import { Link } from 'react-router-dom';
import { Lines, Navbar } from '../components/ui';
import { all } from '../utils/data';
import Hero from '../components/Hero';
import Grid from '../components/Grid';
import { useTitle } from '../utils/useTitle';

function Home() {
  useTitle('Home');
  return <><Navbar /><main><Hero />
    <p className="center"><Link className="btn" to="/explore">Explore all</Link></p></main></>;
}
export default Home;

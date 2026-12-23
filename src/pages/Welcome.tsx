import { Link } from 'react-router-dom';
import { Lines, Navbar } from '../components/ui';
import Hero from '../components/Hero';
import { useTitle } from '../utils/useTitle';

function Welcome() {
  useTitle('Constellation Discovery');
  return <><Navbar /><main className="welcome"><Hero /><Link className="btn" to="/explore">Enter the gallery</Link></main></>;
}
export default Welcome;

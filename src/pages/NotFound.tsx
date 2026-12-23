import { Lines, Navbar } from '../components/ui';
import { useTitle } from '../utils/useTitle';

function NotFound() {
  return <><Navbar /><Lines /><main className="welcome"><header className="hero"><h1>404</h1><p>Not found</p></header></main></>;
}
export default NotFound;

import type { Constellation } from '../types/constellation';
import { Card } from './ui';
export default ({ list }: { list: Constellation[] }) => <div className="grid-cards">{list.map(c => <Card key={c.id} c={c} />)}</div>;

export default function NebulaLayer() {
  return <div className="nebula">{[1, 2, 3, 4].map(n => <i key={n} className={`gas g${n}`} />)}</div>;
}

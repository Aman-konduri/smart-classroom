export default function Skeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="skeleton">
      <div />
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} />
      ))}
    </div>
  );
}

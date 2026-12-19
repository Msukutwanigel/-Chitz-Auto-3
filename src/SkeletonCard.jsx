export default function SkeletonCard() {
  return (
    <li className="car-card skeleton-card">
      <div className="skeleton-img" />
      <div className="skeleton-line" style={{ width: '70%' }} />
      <div className="skeleton-line" style={{ width: '90%' }} />
      <div className="skeleton-line" style={{ width: '50%' }} />
    </li>
  );
}
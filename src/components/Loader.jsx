function SkeletonRow() {
  return (
    <tr className="skeleton-row">
      <td style={{ width: 48 }}>
        <span className="skeleton skeleton-avatar" style={{ width: 36, height: 36 }} />
      </td>
      <td>
        <span className="skeleton skeleton-text" style={{ width: '55%' }} />
      </td>
      <td>
        <span className="skeleton skeleton-text" style={{ width: '70%' }} />
      </td>
      <td>
        <span className="skeleton skeleton-text" style={{ width: 28 }} />
      </td>
      <td style={{ textAlign: 'right' }}>
        <span className="skeleton skeleton-text" style={{ width: 72 }} />
      </td>
    </tr>
  );
}

function Loader({ rows = 5 }) {
  return (
    <table className="students-table" style={{ width: '100%' }}>
      <tbody>
        {Array.from({ length: rows }, (_, i) => <SkeletonRow key={i} />)}
      </tbody>
    </table>
  );
}

export default Loader;

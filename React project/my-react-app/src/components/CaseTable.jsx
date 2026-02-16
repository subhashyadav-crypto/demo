export default function caseTable({cases,onView,onEdit,onDelete}) {
  return (
    <table className="caseTable">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Category</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {cases.map((c) => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.title}</td>
            <td>{c.category}</td>
            <td>
              <span
                className={`statusBadge ${c.status
                  .replace(" ", "")
                  .toLowerCase()}`}
              >
                {c.status}
              </span>
            </td>
            <td>
              <button onClick={() => onView(c)}>View</button>
              <button onClick={() => onEdit(c)}>Edit</button>
              <button onClick={() => onDelete(c.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

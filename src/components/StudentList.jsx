function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function StudentList({ students, onEdit, onDelete }) {
  if (!students.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <i className="bi bi-person-x" />
        </div>
        <p className="empty-title">No students found</p>
        <p className="empty-desc">Try adjusting your search or add a new student record.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="students-table">
        <thead>
          <tr>
            <th style={{ width: 48 }}>#</th>
            <th>Student</th>
            <th>Email</th>
            <th>Age</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td data-label="#">
                <span style={{ color: 'var(--ink-4)', fontSize: 12, fontWeight: 600 }}>
                  {index + 1}
                </span>
              </td>
              <td data-label="Student">
                <div className="student-name-cell">
                  <div className="student-avatar">{getInitials(student.name)}</div>
                  <span className="student-name">{student.name}</span>
                </div>
              </td>
              <td data-label="Email" style={{ color: 'var(--ink-3)' }}>
                {student.email}
              </td>
              <td data-label="Age">
                <span className="marks-badge">
                  <i className="bi bi-person" style={{ fontSize: 10 }} />
                  {student.age} yrs
                </span>
              </td>
              <td data-label="Actions">
                <div className="action-cell">
                  <button
                    className="icon-btn edit"
                    title="Edit student"
                    type="button"
                    onClick={() => onEdit(student.id)}
                  >
                    <i className="bi bi-pencil" />
                  </button>
                  <button
                    className="icon-btn delete"
                    title="Delete student"
                    type="button"
                    onClick={() => onDelete(student)}
                  >
                    <i className="bi bi-trash3" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;

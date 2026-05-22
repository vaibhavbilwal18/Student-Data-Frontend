import { useEffect } from 'react';
import StudentForm from './StudentForm';

function StudentModal({ show, title, student, submitting, onClose, onSubmit }) {
  useEffect(() => {
    document.body.style.overflow = show ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [show]);

  if (!show) return null;

  const isEdit = Boolean(student);

  return (
    <div
      className="modal-backdrop-custom"
      onMouseDown={(e) => { if (e.target === e.currentTarget && !submitting) onClose(); }}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header-custom">
          <div className="modal-header-icon">
            <i className={isEdit ? 'bi bi-pencil-square' : 'bi bi-person-plus'} />
          </div>
          <div>
            <p className="modal-title-custom" id="modal-title">{title}</p>
            <p className="modal-subtitle">
              {isEdit ? 'Update student details and subject marks' : 'Fill in the details to add a new student'}
            </p>
          </div>
          <button
            className="modal-close"
            type="button"
            aria-label="Close"
            onClick={onClose}
            disabled={submitting}
          >
            <i className="bi bi-x-lg" />
          </button>
        </div>

        <div className="modal-body-custom">
          <StudentForm
            initialData={student}
            onSubmit={onSubmit}
            submitting={submitting}
            onCancel={onClose}
          />
        </div>
      </div>
    </div>
  );
}

export default StudentModal;

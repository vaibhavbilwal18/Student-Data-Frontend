import { useEffect, useState } from 'react';

const emptyMark = { subject: '', marks: '' };
const initialValues = { name: '', email: '', age: '', marks: [{ ...emptyMark }] };

function StudentForm({ initialData, onSubmit, submitting, onCancel }) {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors]     = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name:  initialData.name  || '',
        email: initialData.email || '',
        age:   initialData.age   || '',
        marks: initialData.marks?.length ? initialData.marks : [{ ...emptyMark }]
      });
    } else {
      setFormData(initialValues);
    }
    setErrors({});
  }, [initialData]);

  const updateField = (e) => {
    const { name, value } = e.target;
    setFormData((cur) => ({ ...cur, [name]: value }));
  };

  const updateMark = (index, field, value) =>
    setFormData((cur) => ({
      ...cur,
      marks: cur.marks.map((m, i) => (i === index ? { ...m, [field]: value } : m))
    }));

  const addMarkRow = () =>
    setFormData((cur) => ({ ...cur, marks: [...cur.marks, { ...emptyMark }] }));

  const removeMarkRow = (index) =>
    setFormData((cur) => ({
      ...cur,
      marks: cur.marks.length === 1
        ? [{ ...emptyMark }]
        : cur.marks.filter((_, i) => i !== index)
    }));

  const validate = () => {
    const errs = {};
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim())                      errs.name  = 'Name is required';
    if (!formData.email.trim())                     errs.email = 'Email is required';
    else if (!emailRe.test(formData.email.trim()))  errs.email = 'Enter a valid email address';
    if (!formData.age)                              errs.age   = 'Age is required';
    else if (!Number.isInteger(Number(formData.age)) || Number(formData.age) <= 0)
      errs.age = 'Age must be a positive integer';

    const markErrors = formData.marks.map((m) => {
      const me = {};
      if (!m.subject.trim()) me.subject = 'Subject required';
      if (m.marks === '') me.marks = 'Marks required';
      else if (!Number.isInteger(Number(m.marks)) || Number(m.marks) < 0 || Number(m.marks) > 100)
        me.marks = '0 – 100 only';
      return me;
    });
    if (markErrors.some((e) => Object.keys(e).length)) errs.marks = markErrors;

    setErrors(errs);
    return !Object.keys(errs).length;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name:  formData.name.trim(),
      email: formData.email.trim(),
      age:   Number(formData.age),
      marks: formData.marks.map((m) => ({ subject: m.subject.trim(), marks: Number(m.marks) }))
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Student Info */}
      <p className="form-section-title">Student Information</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <div className="form-field">
          <label className="form-label-custom" htmlFor="name">Full Name</label>
          <input
            className={`form-control-custom ${errors.name ? 'is-invalid' : ''}`}
            id="name" name="name" type="text"
            placeholder="e.g. Jane Doe"
            value={formData.name} onChange={updateField}
          />
          {errors.name && (
            <p className="form-error"><i className="bi bi-exclamation-circle" />{errors.name}</p>
          )}
        </div>

        <div className="form-field">
          <label className="form-label-custom" htmlFor="age">Age</label>
          <input
            className={`form-control-custom ${errors.age ? 'is-invalid' : ''}`}
            id="age" name="age" type="number" min="1"
            placeholder="e.g. 20"
            value={formData.age} onChange={updateField}
          />
          {errors.age && (
            <p className="form-error"><i className="bi bi-exclamation-circle" />{errors.age}</p>
          )}
        </div>
      </div>

      <div className="form-field" style={{ marginBottom: 24 }}>
        <label className="form-label-custom" htmlFor="email">Email Address</label>
        <input
          className={`form-control-custom ${errors.email ? 'is-invalid' : ''}`}
          id="email" name="email" type="email"
          placeholder="e.g. jane@university.edu"
          value={formData.email} onChange={updateField}
        />
        {errors.email && (
          <p className="form-error"><i className="bi bi-exclamation-circle" />{errors.email}</p>
        )}
      </div>

      {/* Marks */}
      <div className="marks-header">
        <span className="marks-section-label">
          <i className="bi bi-journal-bookmark" style={{ marginRight: 5 }} />
          Subject Marks
        </span>
        <button className="btn-add-subject" type="button" onClick={addMarkRow}>
          <i className="bi bi-plus-lg" /> Add Subject
        </button>
      </div>

      <div>
        {formData.marks.map((mark, i) => (
          <div className="mark-row" key={i}>
            <div>
              <input
                className={`form-control-custom ${errors.marks?.[i]?.subject ? 'is-invalid' : ''}`}
                type="text" placeholder="Subject name"
                value={mark.subject}
                onChange={(e) => updateMark(i, 'subject', e.target.value)}
              />
              {errors.marks?.[i]?.subject && (
                <p className="form-error" style={{ marginTop: 3, marginBottom: 0 }}>
                  <i className="bi bi-exclamation-circle" />{errors.marks[i].subject}
                </p>
              )}
            </div>

            <div>
              <input
                className={`form-control-custom ${errors.marks?.[i]?.marks ? 'is-invalid' : ''}`}
                type="number" min="0" max="100" placeholder="0–100"
                value={mark.marks}
                onChange={(e) => updateMark(i, 'marks', e.target.value)}
              />
              {errors.marks?.[i]?.marks && (
                <p className="form-error" style={{ marginTop: 3, marginBottom: 0 }}>
                  <i className="bi bi-exclamation-circle" />{errors.marks[i].marks}
                </p>
              )}
            </div>

            <button
              className="btn-remove-mark"
              type="button"
              onClick={() => removeMarkRow(i)}
              title="Remove row"
            >
              <i className="bi bi-x-lg" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer actions */}
      <div className="modal-footer-custom" style={{ margin: '24px -24px -24px', borderRadius: '0 0 24px 24px' }}>
        <button className="btn-cancel" type="button" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
        <button className="btn-save" type="submit" disabled={submitting}>
          {submitting ? (
            <><span className="btn-spinner" /> Saving…</>
          ) : (
            <><i className="bi bi-check-lg" /> {initialData ? 'Update Student' : 'Add Student'}</>
          )}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;

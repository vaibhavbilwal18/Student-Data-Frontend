import { useCallback, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import {
  createStudent, deleteStudent, getStudentById, getStudents, updateStudent
} from '../api/studentApi';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import StudentList from '../components/StudentList';
import StudentModal from '../components/StudentModal';
import { toast } from '../services/toast';

const PAGE_LIMIT = 5;

const getErrorMessage = (err) =>
  err.response?.data?.message || err.message || 'Something went wrong';

function StudentsPage() {
  const [students,       setStudents]       = useState([]);
  const [pagination,     setPagination]     = useState(null);
  const [page,           setPage]           = useState(1);
  const [search,         setSearch]         = useState('');
  const [loading,        setLoading]        = useState(false);
  const [submitting,     setSubmitting]     = useState(false);
  const [modalOpen,      setModalOpen]      = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getStudents(page, PAGE_LIMIT);
      setStudents(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error(getErrorMessage(err), 'Failed to load students');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  const filtered = search.trim()
    ? students.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase())
      )
    : students;

  const openCreate = () => { setSelectedStudent(null); setModalOpen(true); };

  const openEdit = async (id) => {
    setLoading(true);
    try {
      const res = await getStudentById(id);
      setSelectedStudent(res.data.data);
      setModalOpen(true);
    } catch (err) {
      toast.error(getErrorMessage(err), 'Failed to load student');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    if (!submitting) { setModalOpen(false); setSelectedStudent(null); }
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, payload);
        toast.success('Student record updated successfully.', 'Updated!');
      } else {
        await createStudent(payload);
        toast.success('New student created successfully.', 'Student Added!');
      }
      setModalOpen(false);
      setSelectedStudent(null);
      await fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err), 'Save Failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (student) => {
    const result = await Swal.fire({
      icon: 'warning',
      title: 'Delete student?',
      html: `<b>${student.name}</b> and all their marks will be permanently removed.`,
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor:  '#6366f1',
      confirmButtonText: '<i class="bi bi-trash3"></i> Yes, delete',
      cancelButtonText:  'Cancel',
      reverseButtons: true
    });

    if (!result.isConfirmed) return;

    try {
      await deleteStudent(student.id);
      toast.success(`${student.name} has been removed.`, 'Student Deleted');
      if (students.length === 1 && page > 1) setPage((p) => p - 1);
      else await fetchStudents();
    } catch (err) {
      toast.error(getErrorMessage(err), 'Delete Failed');
    }
  };

  const totalStudents = pagination?.totalRecords ?? 0;
  const currentPage   = pagination?.currentPage   ?? 1;
  const totalPages    = pagination?.totalPages     ?? 1;

  return (
    <main className="app-shell">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">Manage student records, subjects &amp; marks</p>
        </div>
        <button className="btn-primary-custom" type="button" onClick={openCreate}>
          <i className="bi bi-person-plus-fill" />
          Add Student
        </button>
      </div>

      {/* Stats Strip */}
      <div className="stats-strip">
        <div className="stat-card">
          <div className="stat-icon indigo"><i className="bi bi-people-fill" /></div>
          <div>
            <div className="stat-value">{totalStudents}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon emerald"><i className="bi bi-file-earmark-text-fill" /></div>
          <div>
            <div className="stat-value">{currentPage}</div>
            <div className="stat-label">Current Page</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber"><i className="bi bi-layers-fill" /></div>
          <div>
            <div className="stat-value">{totalPages}</div>
            <div className="stat-label">Total Pages</div>
          </div>
        </div>
      </div>

      {/* Table Panel */}
      <div className="content-panel">
        <div className="panel-toolbar">
          <div>
            <p className="panel-title">Student Records</p>
            {pagination && (
              <p className="panel-meta">
                {filtered.length} of {pagination.totalRecords} records
              </p>
            )}
          </div>

          <div className="search-wrap">
            <i className="bi bi-search search-icon" />
            <input
              className="search-input"
              type="search"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '8px 0' }}>
            <Loader rows={PAGE_LIMIT} />
          </div>
        ) : (
          <StudentList students={filtered} onEdit={openEdit} onDelete={handleDelete} />
        )}

        <Pagination pagination={pagination} onPageChange={(p) => { setSearch(''); setPage(p); }} />
      </div>

      <StudentModal
        show={modalOpen}
        title={selectedStudent ? 'Edit Student' : 'Add New Student'}
        student={selectedStudent}
        submitting={submitting}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </main>
  );
}

export default StudentsPage;

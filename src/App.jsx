import ToastContainer from './components/ToastContainer';
import StudentsPage from './pages/StudentsPage';

function Navbar() {
  return (
    <nav className="app-navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <i className="bi bi-mortarboard-fill" />
        </div>
        <span className="navbar-brand">EduTrack</span>
        <span className="navbar-badge">Student Portal</span>
      </div>
    </nav>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <StudentsPage />
      <ToastContainer />
    </>
  );
}

export default App;

import './Navbar.css';

function Navbar({ page, setPage }) {
  return (
    <nav className="navbar">
      <button
        className={page === 'home' ? 'nav-button active' : 'nav-button'}
        onClick={() => setPage('home')}
      >
        Home
      </button>

      <button
        className={page === 'history' ? 'nav-button active' : 'nav-button'}
        onClick={() => setPage('history')}
      >
        History
      </button>

      <button
        className={
          page === 'completed'
            ? 'nav-button active'
            : 'nav-button'
        }
        onClick={() => setPage('completed')}
      >
        Completed
      </button>
    </nav>
  );
}

export default Navbar;
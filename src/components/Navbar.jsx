function Navbar({ page, setPage }) {
  return (
    <nav>
      <button onClick={() => setPage('home')}>
        Home
      </button>
      <button onClick={() => setPage('history')}>
        History
      </button>
      <button onClick={() => setPage('completed')}>
        Completed
      </button>
    </nav>
  );
}

export default Navbar;
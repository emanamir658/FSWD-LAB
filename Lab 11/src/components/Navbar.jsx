import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const { cartCount, user, logout } = useStore();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home">
          Shop<span>Zone.</span>
        </a>

        <div className="navbar-nav ms-auto flex-row flex-wrap align-items-center">
          <a className="nav-link px-2" href="#home">
            Home
          </a>
          <a className="nav-link px-2" href="#products">
            Products
          </a>
          <a className="nav-link px-2" href="#reviews">
            Reviews
          </a>
          {user ? (
            <button
              type="button"
              className="nav-link px-2 btn btn-link text-decoration-none"
              onClick={logout}
              title={`Signed in as ${user.email}`}
            >
              {user.name} (Logout)
            </button>
          ) : (
            <a className="nav-link px-2" href="#account">
              Login
            </a>
          )}
          <a className="nav-link px-2" href="#cart">
            🛒 Cart
            {cartCount > 0 && (
              <span className="badge bg-info text-dark ms-1">{cartCount}</span>
            )}
          </a>
        </div>
      </div>
    </nav>
  );
}

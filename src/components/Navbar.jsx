import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout, cartCount }) => {
  return (
    <header className="navbar">
      <div>
        <Link to="/" className="navbar-title">
          online computer store
        </Link>
      </div>
      <div className="navbar-items">
        <Link to="/">Products</Link>
        <Link to="/checkout">Cart ({cartCount})</Link>
        {user && <Link to="/orders">Orders</Link>}
        {user && <Link to="/manage-products">Manage</Link>}
        {user ? (
          <>
            <span>{user.name}</span>
            <button className="link-button" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="link-button">
              Login
            </Link>
            <Link to="/register" className="link-button">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;

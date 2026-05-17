import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/navbar.css";

export default function Navbar({ setIsOpen }) {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  const user = useSelector((state) => state.auth.currentUser);

  const cartCount = useSelector((state) =>
    state.cart.cartItems.reduce((sum, item) => sum + item.quantity, 0)
  );

  const handleLogout = () => {
    dispatch(logout()); 
  };

  return (
    <header className="navbar">

      <div className="nav-left">
        <i
          className="bx bx-menu"
          onClick={() => setIsOpen(true)}
        ></i>

        <h2 className="logo">STORE</h2>
      </div>

      <div className="nav-right">

        <i
          className={`bx ${darkMode ? "bx-sun" : "bx-moon"}`}
          onClick={toggleTheme}
        ></i>

    
        <span className="user">
          <i className="bx bx-user"></i>
          {user?.fullName}
        </span>

        
        <span onClick={() => navigate("/cart")}>
          <i className="bx bx-cart"></i>
          {cartCount}
        </span>

    
        <i
          className="bx bx-log-out"
          onClick={handleLogout}
        ></i>

      </div>

    </header>
  );
}
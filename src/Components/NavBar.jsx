import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>URBAN THREADS</h2>

      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
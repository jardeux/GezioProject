import { NavLink } from "react-router-dom";
import styles from "./PageNav.module.css";
import Logo from "./Logo";
function AppNav() {
  return (
    <nav className={styles.nav}>
      <Logo />

      <ul>
        <li>
          <NavLink to="/pricing">Ücretlendirme</NavLink>
        </li>
        <li>
          <NavLink to="/product">Ürün</NavLink>
        </li>
        <li>
          <NavLink className={styles.ctaLink} to="/login">
            Giriş Yap
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default AppNav;

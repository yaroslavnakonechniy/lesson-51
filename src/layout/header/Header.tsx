import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import styles from "./Header.module.scss"; // Імпорт стилів

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Lesson 51
      </Link>

      <nav className={styles.navLinks}>
        <Link to="/" className={styles.link} title="Home">
          <FaHome />
        </Link>
        <Link to="/profile" className={styles.link} title="Profile">
          <CgProfile />
        </Link>
      </nav>
    </header>
  );
};

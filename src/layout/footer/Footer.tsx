import { FaGithub, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.text}>Created by Yaroslav</div>
      
      <div className={styles.socialLinks}>
        {/* Використовуємо звичайний <a> для зовнішніх посилань */}
        <a 
          href="https://github.com/yaroslavnakonechniy" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.github}
          title="GitHub"
        >
          <FaGithub />
        </a>

        <a 
          href="https://www.youtube.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.youtube}
          title="YouTube"
        >
          <FaYoutube />
        </a>
      </div>
    </footer>
  );
};

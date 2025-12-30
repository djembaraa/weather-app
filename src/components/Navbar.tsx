import Link from 'next/link';
import styles from './Navbar.module.css';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

export default function Navbar({ isDarkMode, toggleTheme }: NavbarProps) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        Djem<span>baraa</span>
      </div>
      
      <div className={styles.links}>
        <Link href="#" className={styles.link}>Home</Link>
        <Link href="#" className={styles.link}>Maps</Link>
        <Link href="#" className={styles.link}>News</Link>
        <Link href="#" className={styles.link}>About</Link>
      </div>

      <button onClick={toggleTheme} className={styles.themeBtn}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  );
}
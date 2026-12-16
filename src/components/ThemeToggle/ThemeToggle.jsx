import styles from './ThemeToggle.module.css';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button type="button" className={styles.button} aria-pressed={isDark} onClick={onToggle}>
      <span aria-hidden="true">{isDark ? '☀️' : '🌙'}</span> Темна тема
    </button>
  );
}

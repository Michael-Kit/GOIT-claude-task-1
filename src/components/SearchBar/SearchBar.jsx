import styles from './SearchBar.module.css';

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor="show-search">
        Пошук за назвою
      </label>
      <input
        id="show-search"
        className={styles.input}
        type="search"
        placeholder="Введіть назву серіалу"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

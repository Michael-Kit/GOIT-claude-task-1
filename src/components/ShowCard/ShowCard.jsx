import styles from './ShowCard.module.css';

export default function ShowCard({ show, onSelect }) {
  const { name, poster, year, rating } = show;

  return (
    <article className={styles.card}>
      {poster ? (
        <img className={styles.poster} src={poster} alt={name} loading="lazy" />
      ) : (
        <div className={styles.noPoster}>Немає постера</div>
      )}
      <div className={styles.info}>
        <h2 className={styles.name}>
          <button type="button" className={styles.button} onClick={() => onSelect(show)}>
            {name}
          </button>
        </h2>
        <p className={styles.meta}>Рік прем'єри: {year ?? '—'}</p>
        <p className={styles.meta}>Рейтинг: {rating ?? '—'}</p>
      </div>
    </article>
  );
}

import styles from './ShowCard.module.css';

export default function ShowCard({ show }) {
  const { name, poster, year, rating, url } = show;

  return (
    <a className={styles.card} href={url} target="_blank" rel="noreferrer">
      {poster ? (
        <img className={styles.poster} src={poster} alt={name} loading="lazy" />
      ) : (
        <div className={styles.noPoster}>Немає постера</div>
      )}
      <div className={styles.info}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.meta}>Рік прем'єри: {year ?? '—'}</p>
        <p className={styles.meta}>Рейтинг: {rating ?? '—'}</p>
      </div>
    </a>
  );
}

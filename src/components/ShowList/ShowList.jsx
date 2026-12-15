import ShowCard from '../ShowCard/ShowCard.jsx';
import styles from './ShowList.module.css';

export default function ShowList({ shows }) {
  return (
    <ul className={styles.list}>
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} />
        </li>
      ))}
    </ul>
  );
}

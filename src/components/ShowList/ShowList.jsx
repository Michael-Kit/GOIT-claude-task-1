import ShowCard from '../ShowCard/ShowCard.jsx';
import styles from './ShowList.module.css';

export default function ShowList({ shows, onSelect }) {
  return (
    <ul className={styles.list}>
      {shows.map((show) => (
        <li key={show.id}>
          <ShowCard show={show} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}

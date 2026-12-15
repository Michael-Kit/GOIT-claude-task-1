import { useEffect, useState } from 'react';
import { fetchShows } from '../../api/tvmaze.js';
import ShowList from '../../components/ShowList/ShowList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx';
import LoadMoreButton from '../../components/LoadMoreButton/LoadMoreButton.jsx';
import styles from './CatalogPage.module.css';

const PAGE_SIZE = 20;

export default function CatalogPage() {
  const [status, setStatus] = useState('loading');
  const [shows, setShows] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();

    fetchShows(controller.signal)
      .then((data) => {
        setShows(data);
        setStatus('success');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Каталог серіалів</h1>
      </header>

      <main className={styles.main}>
        {status === 'loading' && <Loader />}
        {status === 'error' && <ErrorMessage />}
        {status === 'success' &&
          (shows.length > 0 ? (
            <>
              <ShowList shows={shows.slice(0, visibleCount)} />
              {visibleCount < shows.length && (
                <LoadMoreButton
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                />
              )}
            </>
          ) : (
            <p className={styles.empty}>Серіалів не знайдено</p>
          ))}
      </main>

      <footer className={styles.footer}>
        Дані:{' '}
        <a href="https://www.tvmaze.com" target="_blank" rel="noreferrer">
          TVmaze
        </a>
      </footer>
    </div>
  );
}

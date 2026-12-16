import { useEffect, useState } from 'react';
import { fetchShows, searchShows } from '../../api/tvmaze.js';
import useDebouncedValue from '../../hooks/useDebouncedValue.js';
import useTheme from '../../hooks/useTheme.js';
import ShowList from '../../components/ShowList/ShowList.jsx';
import Loader from '../../components/Loader/Loader.jsx';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx';
import LoadMoreButton from '../../components/LoadMoreButton/LoadMoreButton.jsx';
import SearchBar from '../../components/SearchBar/SearchBar.jsx';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle.jsx';
import ShowModal from '../../components/ShowModal/ShowModal.jsx';
import styles from './CatalogPage.module.css';

const PAGE_SIZE = 20;
const SEARCH_DELAY_MS = 400;
const EMPTY_SEARCH = { query: '', status: 'success', shows: [] };

export default function CatalogPage() {
  const [theme, toggleTheme] = useTheme();
  const [status, setStatus] = useState('loading');
  const [shows, setShows] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedShow, setSelectedShow] = useState(null);

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, SEARCH_DELAY_MS);
  const trimmedQuery = query.trim();
  // An empty field shows the catalog at once, without waiting for the debounce.
  const isSearching = trimmedQuery !== '';
  // The query to search for: empty while the user is still typing.
  const settledQuery = debouncedQuery.trim() === trimmedQuery ? trimmedQuery : '';
  // Result of the last finished search; it is stale while its query differs from settledQuery.
  const [search, setSearch] = useState(EMPTY_SEARCH);

  const handleQueryChange = (value) => {
    setQuery(value);
    // Drop the old result, so that the same query typed again shows the loader, not a stale result.
    if (value.trim() === '') setSearch(EMPTY_SEARCH);
  };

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

  useEffect(() => {
    if (settledQuery === '') return;

    const controller = new AbortController();

    searchShows(settledQuery, controller.signal)
      .then((data) => {
        setSearch({ query: settledQuery, status: 'success', shows: data });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setSearch({ query: settledQuery, status: 'error', shows: [] });
      });

    return () => controller.abort();
  }, [settledQuery]);

  const searchStatus =
    settledQuery !== '' && search.query === settledQuery ? search.status : 'loading';

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Каталог серіалів</h1>
        <div className={styles.headerActions}>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main className={styles.main}>
        <SearchBar value={query} onChange={handleQueryChange} />

        {!isSearching ? (
          <>
            {status === 'loading' && <Loader />}
            {status === 'error' && <ErrorMessage />}
            {status === 'success' &&
              (shows.length > 0 ? (
                <>
                  <ShowList
                    shows={shows.slice(0, visibleCount)}
                    onSelect={setSelectedShow}
                  />
                  {visibleCount < shows.length && (
                    <LoadMoreButton
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    />
                  )}
                </>
              ) : (
                <p className={styles.empty}>Серіалів не знайдено</p>
              ))}
          </>
        ) : (
          <>
            {searchStatus === 'loading' && <Loader />}
            {searchStatus === 'error' && <ErrorMessage />}
            {searchStatus === 'success' &&
              (search.shows.length > 0 ? (
                <ShowList shows={search.shows} onSelect={setSelectedShow} />
              ) : (
                <p className={styles.empty} role="status">
                  Нічого не знайдено
                </p>
              ))}
          </>
        )}
      </main>

      {selectedShow && (
        <ShowModal show={selectedShow} onClose={() => setSelectedShow(null)} />
      )}

      <footer className={styles.footer}>
        Дані:{' '}
        <a href="https://www.tvmaze.com" target="_blank" rel="noreferrer">
          TVmaze
        </a>
      </footer>
    </div>
  );
}

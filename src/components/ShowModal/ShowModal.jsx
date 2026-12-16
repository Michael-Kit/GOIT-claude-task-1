import { useEffect, useId, useRef } from 'react';
import styles from './ShowModal.module.css';

// API dates are "YYYY-MM-DD"; they parse as UTC midnight, so format them in UTC too.
function formatDate(date) {
  if (!date) return null;
  return new Date(date).toLocaleDateString('uk-UA', { timeZone: 'UTC' });
}

function isEmpty(value) {
  return value == null || value === '' || (Array.isArray(value) && value.length === 0);
}

function getDetails(show) {
  const schedule = [show.scheduleDays.join(', '), show.scheduleTime]
    .filter((part) => !isEmpty(part))
    .join(', ');
  const channel = show.network && (show.country ? `${show.network} (${show.country})` : show.network);

  return [
    { label: 'Рейтинг', value: show.rating },
    { label: 'Жанри', value: show.genres.join(', ') },
    { label: 'Статус', value: show.status },
    { label: 'Тип', value: show.type },
    { label: 'Мова', value: show.language },
    { label: "Прем'єра", value: formatDate(show.premiered) },
    { label: 'Завершено', value: formatDate(show.ended) },
    { label: 'Тривалість серії', value: show.runtime == null ? null : `${show.runtime} хв` },
    { label: 'Розклад', value: schedule },
    { label: 'Канал', value: channel },
  ].filter((detail) => !isEmpty(detail.value));
}

export default function ShowModal({ show, onClose }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const pressedOnBackdropRef = useRef(false);
  const titleId = useId();
  const details = getDetails(show);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    // showModal() focuses the first link, which can scroll the dialog down past the poster and title.
    // Focus the title instead and show the dialog from the top.
    titleRef.current.focus({ preventScroll: true });
    dialog.scrollTop = 0;
  }, []);

  // Close the native dialog first, so the browser returns focus to the card that opened it.
  // Its "close" event then calls onClose (Escape takes the same path).
  const close = () => dialogRef.current.close();

  // A press on the backdrop has the dialog as its target, but so does a press on the dialog's
  // border or scrollbar, so check that the pointer is outside the dialog box.
  const isOutsideDialog = (event) => {
    const rect = dialogRef.current.getBoundingClientRect();
    return (
      event.target === event.currentTarget &&
      (event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom)
    );
  };

  const handleMouseDown = (event) => {
    pressedOnBackdropRef.current = isOutsideDialog(event);
  };

  // Close only when the press also started on the backdrop: a text selection that ends there must not close it.
  const handleClick = (event) => {
    if (pressedOnBackdropRef.current && isOutsideDialog(event)) close();
    pressedOnBackdropRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
    >
      <div className={styles.content}>
        {show.poster ? (
          <img className={styles.poster} src={show.poster} alt={show.name} />
        ) : (
          <div className={styles.noPoster}>Немає постера</div>
        )}

        <div className={styles.info}>
          <h2 id={titleId} ref={titleRef} className={styles.name} tabIndex={-1}>
            {show.name}
          </h2>

          {details.length > 0 && (
            <dl className={styles.details}>
              {details.map(({ label, value }) => (
                <div key={label} className={styles.row}>
                  <dt className={styles.label}>{label}</dt>
                  <dd className={styles.value}>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {show.summary.length > 0 && (
            <div className={styles.summary}>
              {show.summary.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          <p className={styles.links}>
            <a href={show.url} target="_blank" rel="noreferrer">
              Відкрити на TVmaze
            </a>
            {show.officialSite && (
              <a href={show.officialSite} target="_blank" rel="noreferrer">
                Офіційний сайт
              </a>
            )}
          </p>

          <button type="button" className={styles.closeButton} onClick={close}>
            Закрити
          </button>
        </div>
      </div>
    </dialog>
  );
}

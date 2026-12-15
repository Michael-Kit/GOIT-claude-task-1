import styles from './ErrorMessage.module.css';

export default function ErrorMessage() {
  return (
    <p className={styles.error} role="alert">
      Не вдалося завантажити серіали. Спробуйте пізніше.
    </p>
  );
}

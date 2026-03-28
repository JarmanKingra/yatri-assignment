import styles from "./styles.module.css";

export default function Button({ text, onClick, fullWidth }) {
  return (
    <button
      onClick={onClick}
      className={`${styles.btn} ${fullWidth ? styles.full : ""}`}
    >
      {text}
    </button>
  );
}
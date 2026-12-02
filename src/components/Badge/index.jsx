import styles from "./index.module.css";

const Badge = ({ title }) => {
  return (
    <div className={styles.PickBadge}>
      <p>{title}</p>
    </div>
  );
};

export default Badge;

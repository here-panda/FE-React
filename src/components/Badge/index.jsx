import styles from "./index.module.css";

const Badge = ({ title }) => {
  return (
    <div className={styles.PickBadge}>
      <p className={styles.badgeTex}>{title}</p>
    </div>
  );
};

export default Badge;

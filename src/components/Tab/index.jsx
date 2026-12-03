import styles from "./index.module.css";

const Tab = ({ isSelected, title, handleChangeCategory }) => {
  return (
    <button
      className={`${styles.PickBadge} ${isSelected && styles.active}`}
      onClick={() => handleChangeCategory(title)}
    >
      <p>{title}</p>
    </button>
  );
};

export default Tab;

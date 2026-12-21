import styles from "./index.module.css";

const Tab = ({ isSelected, category, handleChangeCategory, refetch }) => {
  return (
    <button
      className={`${styles.PickBadge} ${isSelected && styles.active}`}
      onClick={async () => {
        await handleChangeCategory(category.id);
        refetch();
      }}
    >
      <p>{category.name}</p>
    </button>
  );
};

export default Tab;

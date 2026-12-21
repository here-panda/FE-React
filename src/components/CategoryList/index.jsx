import Tab from "../Tab";
import styles from "./index.module.css";

const CategoryList = ({
  categories,
  selectedCategory,
  handleChangeCategory,
  refetch,
}) => {
  const allCategories = [{ id: "all", name: "전체" }, ...categories];

  return (
    <div className={styles.categories}>
      {allCategories?.map((category) => {
        const isSelected = category.id === selectedCategory;

        return (
          <Tab
            category={category}
            isSelected={isSelected}
            handleChangeCategory={handleChangeCategory}
            refetch={refetch}
          />
        );
      })}
    </div>
  );
};

export default CategoryList;

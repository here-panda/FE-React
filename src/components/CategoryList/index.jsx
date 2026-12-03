import Tab from "../Tab";
import styles from "./index.module.css";

const CategoryList = ({
  categories,
  selectedCategory,
  handleChangeCategory,
}) => {
  const allCategories = [{ id: "all", name: "전체" }, ...categories];

  return (
    <div className={styles.categories}>
      {allCategories?.map((category) => {
        const isSelected = category.name === selectedCategory;
        console.log({ name: category.name, selectedCategory });
        return (
          <Tab
            title={category.name}
            isSelected={isSelected}
            handleChangeCategory={handleChangeCategory}
          />
        );
      })}
    </div>
  );
};

export default CategoryList;

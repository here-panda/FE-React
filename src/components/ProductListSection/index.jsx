import { useRef, useState } from "react";
import styles from "./index.module.css";
import CategoryList from "../CategoryList";
import { CATEGORIES } from "../../constant/category";
import ProductGridContainer from "../ProductGridContainer";

const ProductListSection = ({
  products,
  featureds,
  categories,
  pagination,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES.all);
  const productList = useRef(null);
  const featuredIds = new Set((featureds ?? []).map(({ id }) => id));

  const filteredProducts = (products ?? []).filter(({ id, category }) => {
    const matchesCategory =
      selectedCategory === CATEGORIES.all ||
      CATEGORIES[category] === selectedCategory;

    return !featuredIds.has(id) && matchesCategory;
  });

  function handleChangeCategory(category) {
    setSelectedCategory(category);
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      productList.current?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
        inline: "nearest",
      });
    });
  }

  return (
    <section ref={productList} className={styles.container}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>여기판다에서 만나는 디저트</h2>
        <p className={styles.count}>{filteredProducts.length}개</p>
      </div>
      <div className={styles.catalog}>
        <CategoryList
          categories={categories ?? []}
          selectedCategory={selectedCategory}
          handleChangeCategory={handleChangeCategory}
        />
        <div className={styles.productsWrapper}>
          <ProductGridContainer
            products={filteredProducts}
            pagination={pagination}
          />
        </div>
      </div>
    </section>
  );
};

export default ProductListSection;

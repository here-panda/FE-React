import { useState } from "react";
import styles from "./index.module.css";
import CategoryList from "../CategoryList";
import ProductGrid from "../ProductGrid";

const ProductListSection = ({ products, featureds, categories }) => {
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const handleChangeCategory = (category) => {
    setSelectedCategory(category);
  };

  let filteredData = products?.filter((product) => {
    const productId = product.id;
    const featuredIdList = featureds?.map((featured) => featured.id);

    return !featuredIdList.includes(productId);
  });

  return (
    <section className={styles.container}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>여기판다에서 만나는 디저트</h2>
        <p className={styles.count}>{filteredData.length}개</p>
      </div>
      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        handleChangeCategory={handleChangeCategory}
      />
      <ProductGrid products={filteredData} />
    </section>
  );
};

export default ProductListSection;

import styles from "./index.module.css";

const ProductListSection = ({ products, featureds, categories }) => {
  let filteredData = products?.filter((product) => {
    const productId = product.id;
    const featuredIdList = featureds?.map((featured) => featured.id);

    return !featuredIdList.includes(productId);
  });

  return (
    <section className={styles.container}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.title}>성수에서 만나는 디저트</h2>
        <p className={styles.count}>3개</p>
      </div>
    </section>
  );
};

export default ProductListSection;

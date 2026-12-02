// @ts-ignore CSS module declarations are not configured in this project.
import styles from "./index.module.css";

const ProductListSection = () => {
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

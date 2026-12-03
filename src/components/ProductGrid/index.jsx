import FoodPicture from "../FoodPicture";
import styles from "./index.module.css";

const ProductGrid = ({ products }) => {
  return (
    <section className={styles.container}>
      <FoodPicture
        src={products?.[0]?.imageUrl}
        caption={""}
        width={295}
        height={200}
      />
    </section>
  );
};

export default ProductGrid;

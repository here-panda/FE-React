import FoodPicture from "../FoodPicture";
import styles from "./index.module.css";

const ProductGrid = ({ products }) => {
  return (
    <section className={styles.container}>
      {products?.map((product, idx) => (
        <FoodPicture
          src={product?.imageUrl}
          caption={""}
          width={295}
          height={200}
          direction={idx % 2 === 0 ? "right" : "left"}
        />
      ))}
    </section>
  );
};

export default ProductGrid;

import ProductCard from "../ProductCard";
import styles from "./index.module.css";

const ProductGridView = ({ products }) => {
  return (
    <section className={styles.container}>
      {products?.map((product) => (
        <ProductCard
          title={product.name}
          category={product.category}
          src={product?.imageUrl}
          instagramUrl={product?.sources[0]?.sourceUrl}
          id={product.id}
          favorite={product.favorite}
        />
      ))}
    </section>
  );
};

export default ProductGridView;

import { useState } from "react";
import { useInfiniteScroll } from "../../hooks/useInfinityScroll";
import ProductCard from "../ProductCard";
import styles from "./index.module.css";

const ProductGrid = ({ products }) => {
  const [isLoading, setIsLoading] = useState(false);

  const sentineRef = useInfiniteScroll({
    hasNextPage: true,
    onLoadMore: async () => {
      setIsLoading(true);

      console.log("더 불러오기");

      await new Promise((resolve) => setTimeout(resolve, 1000));

      setIsLoading(false);
    },
    rootMargin: "156px",
    isLoading,
    threshold: 0.3,
  });

  return (
    <section className={styles.container}>
      {products?.map((product) => (
        <ProductCard
          title={product.name}
          category={product.category}
          src={product?.imageUrl}
          instagramUrl={product?.sources[0]?.sourceUrl}
        />
      ))}

      <div ref={sentineRef}>asdasdas</div>
    </section>
  );
};

export default ProductGrid;

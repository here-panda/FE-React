import { useCallback, useState } from "react";
import { useInfiniteScroll } from "../../hooks/useInfinityScroll";
import ProductCard from "../ProductCard";
import styles from "./index.module.css";
import { getHome } from "../../api/home";

const ProductGrid = ({ products, pagination }) => {
  console.log(pagination);
  const [items, setItems] = useState(products);
  const [isLoading, setIsLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [isError, setIsError] = useState("");
  const [hasNextPage, setHasNextPage] = useState(pagination?.hasNextPage);

  const getHomeData = async () => {
    const result = await getHome(offset, 5);
    console.log(result);
    return result;
  };

  const loadMore = useCallback(async () => {
    if (isLoading || !hasNextPage) return;

    try {
      setIsLoading(true);
      const data = await getHomeData();
      setItems((currentItems) => [...currentItems, ...data.products]);
      setOffset(data.pagination.nextOffset);
      setHasNextPage(data.pagination.hasNextPage);
    } catch (err) {
      setIsError(err);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, hasNextPage]);

  const targetRef = useInfiniteScroll({
    hasNextPage: true,
    onLoadMore: loadMore,
    rootMargin: "156px",
    isLoading,
    threshold: 0.3,
  });

  return (
    <section className={styles.container}>
      {items?.map((product) => (
        <ProductCard
          title={product.name}
          category={product.category}
          src={product?.imageUrl}
          instagramUrl={product?.sources[0]?.sourceUrl}
          id={product.id}
          favorite={product.favorite}
        />
      ))}

      <div ref={targetRef} aria-hidden="true" />
    </section>
  );
};

export default ProductGrid;

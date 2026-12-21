import { useState } from "react";
import { useInfiniteScroll } from "../../hooks/useInfinityScroll";
import { getHome } from "../../api/home";
import { useCallback } from "react";
import ProductGridView from "../ProductGridView";
import { useCategory } from "../../store/categoryStore";
import { useEffect } from "react";

const ProductGridContainer = ({ products, pagination }) => {
  const [items, setItems] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [offset, setOffset] = useState(pagination?.nextOffset ?? 0);
  const [isError, setIsError] = useState("");
  const [hasNextPage, setHasNextPage] = useState(
    pagination?.hasNextPage ?? false,
  );
  const category = useCategory((state) => state.category);

  useEffect(() => {
    const handleChangeItems = () => setItems(products);
    handleChangeItems();
  }, [category, products]);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasNextPage) return;

    setIsLoading(true);
    try {
      const data = await getHome(offset, 5, category);
      setItems((currentItems) => [...currentItems, ...data.products]);
      setOffset(data.pagination.nextOffset);
      setHasNextPage(data.pagination.hasNextPage);
    } catch (err) {
      setIsError(err);
    } finally {
      setIsLoading(false);
    }
  }, [offset, isLoading, hasNextPage]);

  const targetRef = useInfiniteScroll({
    hasNextPage: true,
    onLoadMore: loadMore,
    rootMargin: "156px",
    isLoading,
    threshold: 0.3,
  });

  return (
    <div>
      <ProductGridView products={items} />
      <div ref={targetRef} aria-hidden="true" />
    </div>
  );
};

export default ProductGridContainer;

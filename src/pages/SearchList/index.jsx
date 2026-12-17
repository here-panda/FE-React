import { useQuery } from "@tanstack/react-query";
import { getSearch } from "../../api/home";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import styles from "./index.module.css";
import ProductGridView from "../../components/ProductGridView";
import { useSearchParams } from "react-router";

const SearchList = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const { data } = useQuery({
    queryKey: ["search", query],
    queryFn: () => getSearch(query),
    enabled: Boolean(query),
  });
  return (
    <>
      <Header />
      <div className={styles.container}>
        <p className={styles.mainText}>내가 찾는 디저트</p>
        <ProductGridView products={data?.items} />
        <Footer />
      </div>
    </>
  );
};

export default SearchList;

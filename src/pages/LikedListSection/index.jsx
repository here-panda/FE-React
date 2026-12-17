import { useQuery } from "@tanstack/react-query";
import { getLikedList } from "../../api/home";
import styles from "./index.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductGridView from "../../components/ProductGridView";

const LikedListSection = () => {
  const { data: likedData } = useQuery({
    queryKey: ["liked"],
    queryFn: () => getLikedList(),
  });
  return (
    <>
      <Header />
      <div className={styles.container}>
        <p className={styles.mainText}>내가 찜한 디저트</p>
        <ProductGridView products={likedData?.items} />
        <Footer />
      </div>
    </>
  );
};

export default LikedListSection;

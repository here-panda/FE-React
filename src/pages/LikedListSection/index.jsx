import { useQuery } from "@tanstack/react-query";
import { getLikedList } from "../../api/home";
import styles from "./index.module.css";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ProductGridView from "../../components/ProductGridView";

const LikedListSection = () => {
  const updateTime = (now = new Date()) => {
    const update9AM = new Date();
    update9AM.setTime(9, 0, 0, 0);
    if (now > update9AM) {
      update9AM.getDate() + 1;
    }
    return update9AM.getTime() - now.getTime();
  };

  const { data: likedData } = useQuery({
    queryKey: ["liked"],
    queryFn: () => getLikedList(),
    cacheTime: updateTime,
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

import { useQuery } from "@tanstack/react-query";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import HotItem from "../../components/HotItem";
import MobileHotItem from "../../components/MobileHotItem/Index";
import ProductListSection from "../../components/ProductListSection";
import { useIsMobile } from "../../hooks/useIsMobile";
import { getHome } from "../../api/home";
import styles from "./index.module.css";
import { useCategory } from "../../store/categoryStore";

const HomePage = () => {
  const isMobile = useIsMobile(575);
  const category = useCategory((state) => state.category);
  const {
    data: homeData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["home"],
    queryFn: () => getHome(0, 5, category),
  });

  return (
    <>
      {isLoading ? (
        <p>loadinggggg</p>
      ) : (
        <div className={styles.container}>
          <div className={styles.layout}>
            <Header />
            {isMobile ? (
              <MobileHotItem
                name={homeData?.featured[0].name}
                location={homeData?.featured[0]?.location}
                hashtags={homeData?.featured[0]?.sources[0]?.hashtags}
                imageUrl={homeData?.featured[0]?.imageUrl}
                displayCaption={homeData?.featured[0]?.displayCaption}
                instagramUrl={homeData?.featured[0]?.sources?.[0]?.sourceUrl}
              />
            ) : (
              <HotItem
                name={homeData?.featured[0].name}
                location={homeData?.featured[0]?.location}
                hashtags={homeData?.featured[0]?.sources[0]?.hashtags}
                imageUrl={homeData?.featured[0]?.imageUrl}
                displayCaption={homeData?.featured[0]?.displayCaption}
                instagramUrl={homeData?.featured[0]?.sources?.[0]?.sourceUrl}
              />
            )}
            <ProductListSection
              products={homeData?.products}
              featureds={homeData?.featured}
              categories={homeData?.categories}
              pagination={homeData?.pagination}
              refetch={refetch}
            />
            <Footer />
          </div>
        </div>
      )}
    </>
  );
};

export default HomePage;

import { useQuery } from "@tanstack/react-query";
import { getHome } from "./api/home";
import styles from "./App.module.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HotItem from "./components/HotItem";
import ProductListSection from "./components/ProductListSection";
import MobileHotItem from "./components/MobileHotItem/Index";
import { useIsMobile } from "./hooks/useIsMobile";

function App() {
  const isMobile = useIsMobile(575);

  const { data: homeData, isLoading: isLoadingHomeData } = useQuery({
    queryKey: ["home"],
    queryFn: () => getHome(0),
  });

  return (
    <>
      {isLoadingHomeData ? (
        <div>loading...</div>
      ) : (
        <div className={styles.container}>
          <div className={styles.layout}>
            <Header />
            {isMobile ? (
              <MobileHotItem
                name={homeData?.featured[0]?.name}
                location={homeData?.featured[0]?.location}
                hashtags={homeData?.featured[0]?.sources[0]?.hashtags}
                imageUrl={homeData?.featured[0]?.imageUrl}
                displayCaption={homeData?.featured[0]?.displayCaption}
                instagramUrl={homeData?.featured[0]?.sources?.[0]?.sourceUrl}
              />
            ) : (
              <HotItem
                name={homeData?.featured[0]?.name}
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
            />
            <Footer />
          </div>
        </div>
      )}
    </>
  );
}

export default App;

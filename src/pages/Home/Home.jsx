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
import { mobileSize } from "../../constant/uiConstant";

const HomePage = () => {
  const isMobile = useIsMobile(mobileSize);
  const category = useCategory((state) => state.category);
  const updateTime = (now = new Date()) => {
    const update9AM = new Date();
    update9AM.setTime(9, 0, 0, 0);
    if (now > update9AM) {
      update9AM.getDate() + 1;
    }
    return update9AM.getTime() - now.getTime();
  };
  const {
    data: homeData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["home"],
    queryFn: () => getHome({ limit: 5, offset: 0, category }),
    cacheTime: updateTime,
  });

  if (isLoading) return <p>loadinggggg</p>;
  if (isError) {
    return (
      <div>
        <p>데이터를 불러오지 못했어요.</p>
        <button type="button" onClick={() => refetch()}>
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <>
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
    </>
  );
};

export default HomePage;

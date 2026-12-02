import { useQuery } from "@tanstack/react-query";
import { getHome } from "./api/home";
import styles from "./App.module.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HotItem from "./components/HotItem";
import ProductListSection from "./components/ProductListSection";

function App() {
  const { data: homeData } = useQuery({ queryKey: ["home"], queryFn: getHome });

  console.log(homeData);
  return (
    <div className={styles.container}>
      <Header />
      {/* <HotItem /> */}
      <ProductListSection
        products={homeData?.products}
        categories={homeData?.categories}
        featureds={homeData?.featured}
      />
      <Footer />
    </div>
  );
}

export default App;

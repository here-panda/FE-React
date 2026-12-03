import { useQuery } from "@tanstack/react-query";
import { getHome } from "./api/home";
import styles from "./App.module.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HotItem from "./components/HotItem";

function App() {
  const { data: homeData } = useQuery({ queryKey: ["home"], queryFn: getHome });

  return (
    <div className={styles.container}>
      <div className={styles.layout}>
        <Header />
        <HotItem homeData={homeData} />
        <Footer />
      </div>
    </div>
  );
}

export default App;

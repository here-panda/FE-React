import styles from "./App.module.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HotItem from "./components/HotItem";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <HotItem />
      <Footer />
    </div>
  );
}

export default App;

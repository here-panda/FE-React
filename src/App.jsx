import styles from "./App.module.css";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className={styles.container}>
      <Header />
      <Footer />
    </div>
  );
}

export default App;

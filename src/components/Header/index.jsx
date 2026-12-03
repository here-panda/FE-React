import styles from "./index.module.css";
import panda from "../../assets/panda.png";
import Magnifier from "../../assets//Magnifier.svg";

const Header = () => {
  return (
    <header className={styles.container}>
      <div className={styles.logo}>
        <img src={panda} className={styles.character} />
        <h1>여기판다</h1>
      </div>
      <div className={styles.search}>
        <p>● 성수동</p>
        <div className={styles.searchBlank}>
          <img src={Magnifier} />
          <input placeholder="상품 검색" />
        </div>
      </div>
    </header>
  );
};

export default Header;

import styles from "./index.module.css";
import panda from "../../assets/panda3.png";
import Magnifier from "../../assets//Magnifier.svg";
import { useNavigate } from "react-router";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.container}>
      <div className={styles.logo}>
        <img src={panda} className={styles.character} />
        <h1>여기판다</h1>
      </div>
      <div className={styles.searchLogin}>
        <div className={styles.searchBlank}>
          <img src={Magnifier} />
          <input placeholder="상품 검색" />
        </div>
        <button
          className={styles.loginBtn}
          onClick={() => navigate("/kakao-login")}
        >
          <p>로그인</p>
        </button>
      </div>
    </header>
  );
};

export default Header;

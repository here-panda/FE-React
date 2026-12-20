import styles from "./index.module.css";
import panda from "../../assets/panda3.png";
import { useNavigate } from "react-router";
import SearchBar from "../SearchBar";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className={styles.container}>
      <div className={styles.logo}>
        <img src={panda} className={styles.character} />
        <h1 onClick={() => navigate("/")} className={styles.mainText}>
          여기판다
        </h1>
      </div>
      <div className={styles.searchLogin}>
        <SearchBar />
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

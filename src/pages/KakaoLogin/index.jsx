import styles from "./index.module.css";
import panda from "../../assets/full-body panda.png";
import bubble from "../../assets/kakao-bubble.svg";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
const KakaoLogin = () => {
  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.kakao}>
        <div className={styles.loginWindow}>
          <img className={styles.mascot} src={panda} />
          <p className={styles.mainText}>
            마음에 든 디저트를
            <br />
            모아 두세요
          </p>
          <p className={styles.subText}>
            카카오로 로그인하면 찜한 디저트를 언제든
            <br /> 다시 볼 수 있어요.
          </p>
          <button
            onClick={() =>
              window.open("https://43.201.21.106/v1/auth/kakao", "_self")
            }
            className={styles.kakaoLoginButton}
          >
            <img src={bubble} />
            카카오 로그인
          </button>
          <p className={styles.subText}>계속 둘러보기</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default KakaoLogin;

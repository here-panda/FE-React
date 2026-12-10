import styles from "./index.module.css";

const Buttons = ({ instagramUrl }) => {
  return (
    <button
      onClick={() => {
        window.open(instagramUrl);
      }}
      className={styles.bntStyle}
    >
      <p className={styles.bntText}>판매처 보기</p>
    </button>
  );
};

export default Buttons;

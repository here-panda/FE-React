import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";

const MobileFoodPicture = ({ src, caption }) => {
  const captionArray = caption?.split(",");
  return (
    <div className={styles.pictureOutLine}>
      <img className={styles.tape} src={tape} />
      <img
        className={src ? styles.realPicture : styles.loadingImage}
        src={src ? src : Loading_Panda}
      />
      <div className={styles.captionWrap}>
        <p className={styles.captionText}>{captionArray?.[0] + "."}</p>
      </div>
    </div>
  );
};

export default MobileFoodPicture;

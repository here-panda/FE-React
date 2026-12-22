import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";
import underscore from "../../assets/underscore.svg";

const FoodPicture = ({ src, caption, width, height }) => {
  const captionArray = caption.split(",");
  return (
    <div className={styles.pictureOutLine}>
      <img className={styles.tape} src={tape} />
      <div className={styles.FoodPicture}>
        {" "}
        <img
          loading="lazy"
          style={{
            width: `${width}px`,
            height: `${height}px`,
          }}
          className={src ? styles.realPicture : styles.loadingImage}
          src={src ? src : Loading_Panda}
        />
        <div className={styles.caption}>
          <p className={styles.captionText}>{captionArray[0] + ","}</p>
          <p className={styles.captionText}>{captionArray[1]}</p>
          <img className={styles.underscore} src={underscore} />
        </div>
      </div>
    </div>
  );
};

export default FoodPicture;

import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";
import underscore from "../../assets/underscore.svg";

const FoodPicture = ({ src, caption, width, height, direction }) => {
  const captionArray = caption.split(",");
  return (
    <div>
      <div
        className={
          direction === "right"
            ? styles.pictureOutLineRight
            : styles.pictureOutLineLeft
        }
      >
        <img className={styles.tape} src={tape} />
        <div className={styles.FoodPicture}>
          {" "}
          <img
            style={{
              width: `${width}px`,
              height: `${height}px`,
            }}
            className={src ? styles.realPicture : styles.loadingImage}
            src={src ? src : Loading_Panda}
          />
          <div className={styles.test}>
            <div className={styles.caption}>
              <p>{captionArray[0] + ","}</p>
              <p>{captionArray[1]}</p>
            </div>
            <img className={styles.underscore} src={underscore} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPicture;

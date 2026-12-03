import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";

const FoodPicture = ({ src, caption, width, height, direction }) => {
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
        </div>
      </div>
    </div>
  );
};

export default FoodPicture;

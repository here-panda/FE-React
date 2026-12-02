import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";

const FoodPicture = () => {
  return (
    <div>
      <div className={styles.pictureOutLine}>
        <img className={styles.tape} src={tape} />
        <div className={styles.FoodPicture}></div>
      </div>
    </div>
  );
};

export default FoodPicture;

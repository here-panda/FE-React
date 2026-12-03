import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";

const FoodPicture = ({ homeData }) => {
  const isExistImage = homeData?.featured[0]?.imageUrl;

  return (
    <div>
      <div className={styles.pictureOutLine}>
        <img className={styles.tape} src={tape} />
        <div className={styles.FoodPicture}>
          {" "}
          <img
            className={isExistImage ? styles.realPicture : styles.loadingImage}
            src={isExistImage ? homeData?.featured[0].imageUrl : Loading_Panda}
          />
          {/* || src={} */}
        </div>
      </div>
    </div>
  );
};

export default FoodPicture;

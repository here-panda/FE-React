import styles from "./index.module.css";
import Buttons from "../Buttons";
import FoodPicture from "../FoodPicture";
import Badge from "../Badge";

const HotItem = ({ homeData }) => {
  return (
    <div className={styles.HotItem}>
      <div className={styles.hotItemText}>
        <Badge
          title={homeData?.featured[0].location?.split(" ")[0] + " 디저트 픽"}
        />
        <h1 className={styles.mainText}>{homeData?.featured[0].name}</h1>
        <p className={styles.infoText}>
          {homeData?.featured[0].displayCaption}
        </p>
        <Buttons />
      </div>
      <FoodPicture homeData={homeData} />
    </div>
  );
};

export default HotItem;

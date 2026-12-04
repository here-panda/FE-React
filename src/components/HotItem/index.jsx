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
        <p className={styles.infoText}>{homeData?.featured[0].location}</p>
        <p className={styles.infoText}>
          {homeData?.featured[0].sources[0].hashtags?.join(" ")}
        </p>
        <Buttons />
      </div>
      <FoodPicture
        src={homeData?.featured[0].imageUrl}
        caption={homeData?.featured[0].displayCaption}
        width={430}
        height={295}
      />
    </div>
  );
};

export default HotItem;

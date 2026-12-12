import styles from "./index.module.css";
import Buttons from "../Buttons";
import Badge from "../Badge";
import MobileFoodPicture from "../MobileFoodPicture";

const MobileHotItem = ({
  name,
  location,
  imageUrl,
  displayCaption,
  instagramUrl,
}) => {
  return (
    <div className={styles.HotItem}>
      <div className={styles.hotItemText}>
        <Badge title={location?.split(" ")?.[0] + " 디저트 픽"} />
        <h1 className={styles.mainText}>{name}</h1>
        <p className={styles.infoText}>{location}</p>
        <div className={styles.photoBtn}>
          <MobileFoodPicture src={imageUrl} caption={displayCaption} />
          <Buttons instagramUrl={instagramUrl} />
        </div>
      </div>
    </div>
  );
};

export default MobileHotItem;

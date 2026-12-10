import styles from "./index.module.css";
import Buttons from "../Buttons";
import Badge from "../Badge";
import FoodPicture from "../FoodPicture";

const HotItem = ({
  name,
  location,
  hashtags,
  imageUrl,
  displayCaption,
  instagramUrl,
}) => {
  return (
    <div className={styles.HotItem}>
      <div className={styles.hotItemText}>
        <Badge title={location?.split(" ")[0] + " 디저트 픽"} />
        <h1 className={styles.mainText}>{name}</h1>
        <p className={styles.infoText}>{location}</p>
        <div className={styles.info}>
          <div className={`${styles.hashtags} ${styles.infoText}`}>
            {hashtags.map((hashtag) => (
              <p className={styles.hashtag}>{hashtag}</p>
            ))}
          </div>
        </div>
        <Buttons instagramUrl={instagramUrl} />
      </div>
      <FoodPicture
        src={imageUrl}
        caption={displayCaption}
        width={430}
        height={295}
      />
    </div>
  );
};

export default HotItem;

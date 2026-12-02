import styles from "./index.module.css";
import Buttons from "../Buttons";
import PickBadge from "../PickBadge";
import FoodPicture from "../FoodPicture";

const HotItem = () => {
  return (
    <div className={styles.HotItem}>
      <div className={styles.hotItemText}>
        <PickBadge />
        <h1 className={styles.mainText}>
          딸기 생크림
          <br /> 케이크
        </h1>
        <p className={styles.infoText}>겹겹이 쌓은 딸기와 부드러운 크림.</p>
        <Buttons />
      </div>
      <FoodPicture />
    </div>
  );
};

export default HotItem;

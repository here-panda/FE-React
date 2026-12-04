import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";
import { CATEGORIES } from "../../constant/category";

const ProductCard = ({ title, category, src, instagramUrl }) => {
  return (
    <a href={instagramUrl} target="_blank" className={styles.pictureOutLine}>
      <div>
        <img className={styles.tape} src={tape} />
        <div className={styles.FoodPicture}>
          <img
            className={src ? styles.realPicture : styles.loadingImage}
            src={src ? src : Loading_Panda}
          />
        </div>

        <div className={styles.info}>
          <p className={styles.name}>{title}</p>
          <p className={styles.category}>{CATEGORIES[category]}</p>
        </div>
      </div>
    </a>
  );
};

export default ProductCard;

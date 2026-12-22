import styles from "./index.module.css";
import Loading_Panda from "../../assets/loading panda.gif";

const ProductDetailCard = ({ src }) => {
  return (
    <a className={styles.pictureOutLine}>
      <div className={styles.FoodPicture}>
        <img
          className={src ? styles.realPicture : styles.loadingImage}
          src={src ? src : Loading_Panda}
        />
      </div>
    </a>
  );
};

export default ProductDetailCard;

import styles from "./index.module.css";
import tape from "../../assets/회색 테이프.png";
import Loading_Panda from "../../assets/loading panda.gif";
import { CATEGORIES } from "../../constant/category";
import panda from "../../assets/panda-like.svg";
import likePanda from "../../assets/panda-thumbs-up.svg";
import { useState } from "react";
import { DeleteLikedItem, updateLikedItem } from "../../api/home";
import { useMutation } from "@tanstack/react-query";

const ProductCard = ({ id, title, category, src, instagramUrl, favorite }) => {
  const [isLiked, setIsLiked] = useState(favorite);
  const { mutate } = useMutation({
    mutationFn: (id) => {
      if (!isLiked) {
        DeleteLikedItem(id);
      } else {
        updateLikedItem(id);
      }
    },
  });

  return (
    <a href={instagramUrl} target="_blank" className={styles.pictureOutLine}>
      <div>
        <img className={styles.tape} src={tape} />
        <button
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setIsLiked((current) => !current);
            mutate(id);
          }}
          className={styles.like}
        >
          <img src={isLiked ? likePanda : panda} className={styles.likePanda} />
        </button>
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

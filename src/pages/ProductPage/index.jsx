import { useParams } from "react-router";
import Header from "../../components/Header";
import ProductCard from "../../components/ProductCard";
import styles from "./index.module.css";
import { useQuery } from "@tanstack/react-query";
import { getProductDetail } from "../../api/home";
import NaverMap from "../../components/NaverMap";

const ProductPage = () => {
  const { id } = useParams();

  const { data } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductDetail(id),
    enabled: Boolean(id),
  });

  const categoryLabels = {
    cake: "케이크",
    bakery: "베이커리",
    pudding: "푸딩",
    other: "기타",
  };

  const categoryName = categoryLabels[data?.category] ?? data?.category;

  const shortAddress = (address = "") =>
    address.trim().split(/\s+/).slice(0, 2).join(" ");

  return (
    <>
      <Header />
      <div className={styles.container}>
        <button className={styles.menu}>
          <p>‹ 상품 목록</p>
        </button>
        <div className={styles.mainContent}>
          <ProductCard src={data?.imageUrl} />
          <div className={styles.infoSection}>
            <div className={styles.category}>
              <button>{categoryName}</button>
              <p>{shortAddress(data?.location)}</p>
            </div>
            <p className={styles.productName}>{data?.name}</p>
            <p className={styles.productCaption}>{data?.displayCaption}</p>
            <div className={styles.divider} />
            <p className={styles.menuText}>상품설명</p>
            <p className={styles.infoText}>{data?.sources[0]?.caption}</p>
            <a
              href={data?.sources[0]?.sourceUrl}
              target="_blank"
              className={styles.instarLink}
            >
              인스타그램 원문 보기 ↗
            </a>
            <div className={styles.divider} />
            <p className={styles.menuText}>판매처 위치</p>
            <NaverMap
              storeName={data?.storeName}
              latitude={data?.latitude}
              longitude={data?.longitude}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPage;

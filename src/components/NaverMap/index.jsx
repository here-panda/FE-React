import { useEffect, useRef } from "react";
import styles from "./index.module.css";

const NaverMap = ({ latitude, longitude, storeName }) => {
  const mapElement = useRef(null);

  useEffect(() => {
    if (!window.naver || !mapElement.current || !latitude || !longitude) return;

    const position = new window.naver.maps.LatLng(latitude, longitude);

    const map = new window.naver.maps.Map(mapElement.current, {
      center: position,
      zoom: 15,
      zoomControl: true, // 확대·축소 컨트롤 표시
      zoomControlOptions: {
        style: window.naver.maps.ZoomControlStyle.SMALL, // SMALL 또는 LARGE
        position: window.naver.maps.Position.TOP_RIGHT, // 버튼 위치 설정
      },
    });

    new window.naver.maps.Marker({
      map,
      position,
    });

    return () => {};
  }, [latitude, longitude]);

  const openDirections = () => {
    const params = new URLSearchParams({
      dlat: String(latitude),
      dlng: String(longitude),
      dname: storeName,
      appname: "here-panda",
    });

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      // 네이버 지도 앱의 자동차 길찾기
      window.location.href = `nmap://route/car?${params.toString()}`;
    } else {
      // PC에서는 목적지를 네이버 지도 웹에서 검색
      const searchUrl = `https://map.naver.com/p/search/${encodeURIComponent(storeName)}`;

      window.open(searchUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div>
      <div ref={mapElement} style={{ width: "100%", height: "250px" }} />
      <button onClick={openDirections} className={styles.mapBtn}>
        <p>네이버 지도에서 보기 ↗</p>
      </button>
    </div>
  );
};

export default NaverMap;

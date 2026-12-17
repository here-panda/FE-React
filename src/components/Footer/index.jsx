import styles from "./index.module.css";
import homeIcon from "../../assets/homeIcon.svg";
import likeIcon from "../../assets/likeIcon.svg";
import searchIcon from "../../assets/searchIcon.svg";
import { useTab } from "../../store/tabStore";
import { useNavigate, useSearchParams } from "react-router";

const Footer = () => {
  const currentTab = useTab((state) => state.tab);
  const handleChangeTab = useTab((state) => state.updateTab);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  console.log(query);

  const TAB = {
    홈: "home",
    탐색: "search",
    찜: "like",
  };

  const TAB_MENU = [
    { title: "홈", icon: homeIcon, href: `/${query ? "?q=" + query : ""}` },
    {
      title: "탐색",
      icon: searchIcon,
      href: `/search${query ? "?q=" + query : ""} `,
    },
    {
      title: "찜",
      icon: likeIcon,
      href: `/liked-list${query ? "?q=" + query : ""}`,
    },
  ];

  return (
    <footer className={styles.container}>
      {TAB_MENU.map((tab) => (
        <div
          draggable={false}
          className={`${styles.tab} ${currentTab === TAB[tab.title] && styles.active}`}
          onClick={() => {
            handleChangeTab(TAB[tab.title]);
            console.log(tab.href);
            navigate(tab.href);
          }}
        >
          <img
            draggable={false}
            src={tab.icon}
            className={styles.tabIcon}
            alt={tab.title}
          />
          <p className={styles.title}>{tab.title}</p>
        </div>
      ))}
    </footer>
  );
};

export default Footer;

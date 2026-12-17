import { useState } from "react";
import Magnifier from "../../assets//Magnifier.svg";
import styles from "./index.module.css";
import { useNavigate } from "react-router";

const SearchBar = () => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  function submitByEnter(event) {
    if (event.key === "Enter") {
      navigate(`/search?q=${encodeURIComponent(input)}`);
    }
  }

  return (
    <div className={styles.searchBlank}>
      <img src={Magnifier} />
      <input
        onChange={(e) => {
          setInput(e.target.value);
        }}
        onKeyDown={submitByEnter}
        placeholder="상품 검색"
      />
    </div>
  );
};

export default SearchBar;

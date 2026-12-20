import KakaoLogin from "./pages/KakaoLogin";
import { Route, Routes } from "react-router";
import HomePage from "./pages/Home/Home";
import LikedListSection from "./pages/LikedListSection";
import SearchList from "./pages/SearchList";
import ProductPage from "./pages/ProductPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/liked-list" element={<LikedListSection />} />
        <Route path="/kakao-login" element={<KakaoLogin />} />
        <Route path="/search" element={<SearchList />} />
        <Route path="/product/:id" element={<ProductPage />} />
      </Routes>
    </>
  );
}

export default App;

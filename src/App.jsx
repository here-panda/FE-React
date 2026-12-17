import KakaoLogin from "./pages/KakaoLogin";
import { Route, Routes } from "react-router";
import HomePage from "./pages/Home/Home";
import LikedListSection from "./components/LikedListSection";
import SearchList from "./pages/SearchList";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/liked-list" element={<LikedListSection />} />
        <Route path="/kakao-login" element={<KakaoLogin />} />
        <Route path="/search" element={<SearchList />} />
      </Routes>
    </>
  );
}

export default App;

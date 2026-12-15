import KakaoLogin from "./pages/KakaoLogin";
import { Route, Routes } from "react-router";
import HomePage from "./pages/Home/Home";
import LikedListSection from "./components/LikedListSection";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/liked-list" element={<LikedListSection />} />
        <Route path="/kakao-login" element={<KakaoLogin />} />
      </Routes>
    </>
  );
}

export default App;

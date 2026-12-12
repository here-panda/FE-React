import KakaoLogin from "./pages/KakaoLogin";
import { Route, Routes } from "react-router";
import HomePage from "./pages/Home/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/kakao-login" element={<KakaoLogin />} />
      </Routes>
    </>
  );
}

export default App;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import VideoList from "./pages/VideoList"; // 기존 페이지 유지
import VideoDetail from "./pages/VideoDetail";
import Button from "./components/Button";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home"; // 새로운 홈 페이지

// ✨ 통합된 App 컴포넌트
function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen">
        {/* 1. 헤더 영역 (Button 포함) */}
        <Header />
        <Button label="클릭하세요" onClick={handleClick} />

        {/* 2. 사이드바 + 메인 콘텐츠 영역 */}
        <div className="flex flex-1 overflow-hidden">
          {/* 사이드바 */}
          <Sidebar />

          {/* 메인 콘텐츠 (라우팅 적용) */}
          <main className="min-w-0 flex-1 overflow-auto bg-gray-50 p-6">
            <Routes>
              {/* 홈 페이지 (기존 VideoList 대체) */}
              <Route path="/" element={<Home />} />

              {/* 비디오 상세 페이지 (기존 유지) */}
              <Route path="/videos/:id" element={<VideoDetail />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

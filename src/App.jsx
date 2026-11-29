import { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Page from "./pages/Page/Page";

// 주소의 언어 키로 로드맵 이름과 아이콘 찾기
const languages = {
  c: { name: "C", icon: "c.svg" },
  java: { name: "Java", icon: "java.svg" },
  python: { name: "Python", icon: "python-logo.svg" },
  javascript: { name: "JavaScript", icon: "js.svg" },
  flutter: { name: "Flutter", icon: "flutter.png" },
};

// 주소 끝의 언어를 확인하고 없거나 알 수 없는 값이면 Python 선택
function getLanguage() {
  const key = window.location.hash.slice(1);
  return Object.hasOwn(languages, key) ? key : "python";
}

// 내비게이션과 학습 로드맵 표시
export default function App() {
  const [language, setLanguage] = useState(getLanguage);

  // 메뉴 클릭이나 뒤로 가기로 주소가 바뀌면 선택 언어 갱신
  useEffect(() => {
    function syncLanguage() {
      setLanguage(getLanguage());
    }

    window.addEventListener("hashchange", syncLanguage);
    syncLanguage();
    return () => window.removeEventListener("hashchange", syncLanguage);
  }, []);

  return (
    <div>
      <Navbar language={language} />
      <Page key={language} language={language} {...languages[language]} />
    </div>
  );
}

import { useEffect, useState } from "react";
import "./ThemeToggle.css";

const themeKey = "charsing-theme";

// 저장된 테마를 읽어 다크모드 여부 반환
function loadTheme() {
  try {
    return localStorage.getItem(themeKey) === "dark";
  } catch {
    return false;
  }
}

// 테마 전환 및 선택한 모드 저장
export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(loadTheme);

  // 선택한 테마를 HTML에 적용하고 새로고침 후에도 쓰도록 저장
  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem(themeKey, theme);
    } catch (error) {
      console.warn("테마를 저장하지 못했습니다.", error);
    }
  }, [isDark]);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="다크 모드"
      aria-pressed={isDark}
      onClick={() => setIsDark((previous) => !previous)}
    >
      <img
        className="theme-toggle-icon"
        src={isDark ? "/images/theme-moon.svg" : "/images/theme-sun.svg"}
        alt=""
      />
    </button>
  );
}

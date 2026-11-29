import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Navbar.css';

// 왼쪽부터 표시할 언어 메뉴와 아이콘 파일 지정
const menus = [
  { id: 1, language: 'C', icon: 'c.svg' },
  { id: 2, language: 'Java', icon: 'java.svg' },
  { id: 3, language: 'Python', icon: 'python-logo.svg' },
  { id: 4, language: 'JavaScript', icon: 'js.svg' },
  { id: 5, language: 'Flutter', icon: 'flutter.png' },
];

// 언어별 이동 링크를 만들고 현재 메뉴에 선택 표시
export default function Navbar({ language: activeLanguage }) {
  return (
    <nav className="navbar" aria-label="상단 네비게이션">
      <div className="navbar-inner">
        <a className="navbar-brand" href="/" aria-label="차곡 홈">
          <img className="brand-light" src="/images/chagok-logo.svg" alt="차곡" />
          <img className="brand-dark" src="/images/chagok-logo-dark.svg" alt="차곡" />
        </a>
        <div className="navbar-menu">
          {menus.map(({ id, language, icon }) => (
            <a
              key={id}
              href={`#${language.toLowerCase()}`}
              className="navbar-block"
              aria-label={`${language} 학습 메뉴 ${id}`}
              aria-current={activeLanguage === language.toLowerCase() ? 'page' : undefined}
            >
              <img src={`/images/${icon}`} alt="" />
            </a>
          ))}
        </div>
        <div className="navbar-right">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

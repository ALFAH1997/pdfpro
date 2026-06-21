import { useState } from 'react';
import type { Language } from '../App';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  activePage: string;
  setActivePage: (p: string) => void;
  onBack: () => void;
}

const t = {
  en: { home: 'Home', tools: 'Tools', blog: 'Blog', contact: 'Contact', login: 'Login', signup: 'Sign Up', lang: 'عربي' },
  ar: { home: 'الرئيسية', tools: 'الأدوات', blog: 'المدونة', contact: 'اتصل بنا', login: 'تسجيل الدخول', signup: 'إنشاء حساب', lang: 'English' },
};

export default function Header({ lang, setLang, activePage, setActivePage, onBack }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const tx = t[lang];

  const navItems = [
    { key: 'home', label: tx.home },
    { key: 'tools', label: tx.tools },
    { key: 'blog', label: tx.blog },
    { key: 'contact', label: tx.contact },
  ];

  const handleNav = (key: string) => {
    if (key === 'home') onBack();
    else setActivePage(key);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          {/* Logo */}
          <div className="logo" onClick={onBack} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onBack()}>
            <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="10" fill="#2196F3" />
              <rect x="10" y="8" width="14" height="18" rx="2" fill="white" fillOpacity="0.9" />
              <path d="M14 8h7l7 7v11a2 2 0 01-2 2H14" stroke="none" />
              <path d="M21 8l7 7h-5a2 2 0 01-2-2V8z" fill="white" fillOpacity="0.5" />
              <rect x="18" y="20" width="12" height="14" rx="2" fill="#FF5722" />
              <path d="M21 23h6M21 26h4M21 29h5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            PDF<span>Pro</span>
          </div>

          {/* Desktop Nav */}
          <nav className="nav">
            {navItems.map((item) => (
              <button
                key={item.key}
                className={`nav-link ${activePage === item.key ? 'active' : ''}`}
                onClick={() => handleNav(item.key)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <button className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
              🌐 {tx.lang}
            </button>
            <button className="btn btn-outline" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              {tx.login}
            </button>
            <button className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              {tx.signup}
            </button>
            {/* Hamburger */}
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
              <span style={{ opacity: menuOpen ? 0 : 1 }} />
              <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {navItems.map((item) => (
          <button
            key={item.key}
            className="mobile-nav-link"
            onClick={() => handleNav(item.key)}
          >
            {item.label}
          </button>
        ))}
        <div style={{ display: 'flex', gap: '10px', padding: '8px 0 4px' }}>
          <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>{tx.login}</button>
          <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>{tx.signup}</button>
        </div>
      </div>
    </header>
  );
}

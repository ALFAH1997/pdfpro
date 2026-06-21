import type { Language } from '../App';

interface HeroProps {
  lang: Language;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const t = {
  en: {
    badge: '100% Free • No Registration Required',
    title1: 'Free PDF Tools —',
    title2: 'Everything You Need',
    title3: 'in One Place',
    desc: 'Convert, compress, merge, split, edit and sign PDF files online — fast, secure, and completely free. No software installation required.',
    placeholder: 'Search for a tool... e.g. "Compress PDF"',
    searchBtn: '🔍 Search',
    quickLabel: 'Popular:',
    chips: ['PDF to Word', 'Compress PDF', 'Merge PDF', 'eSign PDF', 'Split PDF'],
  },
  ar: {
    badge: '١٠٠٪ مجاني • لا يلزم تسجيل',
    title1: 'أدوات PDF المجانية —',
    title2: 'كل ما تحتاجه',
    title3: 'في مكان واحد',
    desc: 'تحويل وضغط ودمج وتقسيم وتحرير وتوقيع ملفات PDF عبر الإنترنت — بسرعة وأمان ومجاناً تماماً. لا حاجة لتثبيت أي برنامج.',
    placeholder: 'ابحث عن أداة... مثلاً "ضغط PDF"',
    searchBtn: '🔍 بحث',
    quickLabel: 'الأكثر طلباً:',
    chips: ['PDF إلى Word', 'ضغط PDF', 'دمج PDF', 'توقيع PDF', 'تقسيم PDF'],
  },
};

export default function HeroSection({ lang, searchQuery, setSearchQuery }: HeroProps) {
  const tx = t[lang];

  return (
    <section className="hero">
      {/* Decorative shapes */}
      <div className="hero-shapes">
        <div className="hero-shape hero-shape-1" />
        <div className="hero-shape hero-shape-2" />
        <div className="hero-shape hero-shape-3" />
      </div>

      <div className="container">
        <div className="hero-content animate-in">
          {/* Badge */}
          <div className="hero-badge">
            <span className="dot" />
            {tx.badge}
          </div>

          {/* Title */}
          <h1 className="hero-title">
            {tx.title1}{' '}
            <span className="highlight">{tx.title2}</span>
            <br />
            {tx.title3}
          </h1>

          {/* Description */}
          <p className="hero-description">{tx.desc}</p>

          {/* Search Bar */}
          <div className="hero-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder={tx.placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search tools"
            />
            <button>{tx.searchBtn}</button>
          </div>

          {/* Quick chips */}
          <div className="hero-quick-tools">
            <span className="hero-quick-label">{tx.quickLabel}</span>
            {tx.chips.map((chip) => (
              <button
                key={chip}
                className="hero-quick-chip"
                onClick={() => setSearchQuery(chip)}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

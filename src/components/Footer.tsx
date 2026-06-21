import type { Language } from '../App';

interface FooterProps {
  lang: Language;
  setActivePage: (p: string) => void;
}

const content = {
  en: {
    tagline: 'Your all-in-one free PDF toolkit. Process files securely, instantly, and without registration.',
    tools: {
      title: 'Tools',
      links: ['PDF to Word', 'Word to PDF', 'Compress PDF', 'Merge PDF', 'Split PDF', 'Edit PDF', 'PDF to JPG', 'eSign PDF'],
    },
    company: {
      title: 'Company',
      links: ['About Us', 'Blog', 'Careers', 'Press'],
    },
    support: {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
    },
    copyright: `© ${new Date().getFullYear()} PDFPro Tools. All rights reserved.`,
    legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  },
  ar: {
    tagline: 'مجموعة أدوات PDF المجانية الشاملة. معالجة الملفات بأمان وفورية ودون تسجيل.',
    tools: {
      title: 'الأدوات',
      links: ['PDF إلى Word', 'Word إلى PDF', 'ضغط PDF', 'دمج PDF', 'تقسيم PDF', 'تحرير PDF', 'PDF إلى JPG', 'توقيع PDF'],
    },
    company: {
      title: 'الشركة',
      links: ['من نحن', 'المدونة', 'وظائف', 'الصحافة'],
    },
    support: {
      title: 'الدعم',
      links: ['مركز المساعدة', 'اتصل بنا', 'سياسة الخصوصية', 'شروط الاستخدام', 'سياسة الكوكيز', 'GDPR'],
    },
    copyright: `© ${new Date().getFullYear()} PDFPro Tools. جميع الحقوق محفوظة.`,
    legal: ['سياسة الخصوصية', 'شروط الاستخدام', 'سياسة الكوكيز'],
  },
};

const socialLinks = [
  { icon: '𝕏', label: 'Twitter', href: '#' },
  { icon: 'f', label: 'Facebook', href: '#', style: { fontWeight: 'bold', fontFamily: 'serif' } },
  { icon: 'in', label: 'LinkedIn', href: '#', style: { fontSize: '0.7rem', fontWeight: 'bold' } },
  { icon: '▶', label: 'YouTube', href: '#' },
];

export default function Footer({ lang, setActivePage }: FooterProps) {
  const tx = content[lang];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="10" fill="#2196F3" />
                <rect x="10" y="8" width="14" height="18" rx="2" fill="white" fillOpacity="0.9" />
                <path d="M21 8l7 7h-5a2 2 0 01-2-2V8z" fill="white" fillOpacity="0.5" />
                <rect x="18" y="20" width="12" height="14" rx="2" fill="#FF5722" />
              </svg>
              PDF<span>Pro</span>
            </div>
            <p className="footer-tagline">{tx.tagline}</p>
            <div className="social-links">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} className="social-link" aria-label={s.label} title={s.label}>
                  <span style={s.style}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h4 className="footer-col-title">{tx.tools.title}</h4>
            <div className="footer-links">
              {tx.tools.links.map((link) => (
                <button key={link} className="footer-link" onClick={() => setActivePage('tools')}>
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="footer-col-title">{tx.company.title}</h4>
            <div className="footer-links">
              {tx.company.links.map((link) => (
                <button key={link} className="footer-link" onClick={() => setActivePage('about')}>
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="footer-col-title">{tx.support.title}</h4>
            <div className="footer-links">
              {tx.support.links.map((link) => (
                <button key={link} className="footer-link" onClick={() => setActivePage('support')}>
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{
          background: 'rgba(33, 150, 243, 0.12)',
          border: '1px solid rgba(33, 150, 243, 0.2)',
          borderRadius: '16px',
          padding: '28px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
          flexWrap: 'wrap',
          marginBottom: '40px',
        }}>
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, marginBottom: '4px' }}>
              {lang === 'ar' ? '📧 اشترك في نشرتنا البريدية' : '📧 Subscribe to our Newsletter'}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
              {lang === 'ar' ? 'احصل على آخر الأخبار والأدوات الجديدة' : 'Get the latest news and new tool updates'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flex: '1', maxWidth: '400px', minWidth: '260px' }}>
            <input
              type="email"
              placeholder={lang === 'ar' ? 'بريدك الإلكتروني...' : 'Your email address...'}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '0.88rem',
                outline: 'none',
                fontFamily: 'inherit',
              }}
            />
            <button className="btn btn-primary" style={{ padding: '10px 20px', flexShrink: 0 }}>
              {lang === 'ar' ? 'اشترك' : 'Subscribe'}
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">{tx.copyright}</p>
          <div className="footer-legal-links">
            {tx.legal.map((link) => (
              <button key={link} className="footer-legal-link">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

import type { Language } from '../App';

interface FeaturesSectionProps {
  lang: Language;
}

const features = {
  en: {
    title: 'Why Choose PDFPro Tools?',
    subtitle: 'We provide the best PDF experience — simple, secure, and accessible everywhere',
    items: [
      {
        icon: '⚡',
        color: '#FFF8E1',
        iconColor: '#F9A825',
        title: 'Fast & Secure Processing',
        desc: 'Your files are processed on secure servers with 256-bit SSL encryption. Files are automatically deleted after 1 hour for your privacy.',
        points: ['256-bit SSL encryption', 'Auto-delete after 1 hour', 'ISO 27001 certified servers'],
      },
      {
        icon: '🚀',
        color: '#E3F2FD',
        iconColor: '#1E88E5',
        title: 'No Registration Required',
        desc: 'Start using all PDF tools instantly without creating an account. Just upload, process, and download — completely free.',
        points: ['No account needed', 'Unlimited free usage', 'No watermarks on output'],
      },
      {
        icon: '📱',
        color: '#E8F5E9',
        iconColor: '#43A047',
        title: 'Works on All Devices',
        desc: 'Access all PDF tools from any device — desktop, tablet, or mobile. Works on Windows, Mac, Linux, iOS, and Android.',
        points: ['Desktop, tablet & mobile', 'All major browsers', 'No software installation'],
      },
    ],
  },
  ar: {
    title: 'لماذا تختار PDFPro Tools؟',
    subtitle: 'نقدم أفضل تجربة PDF — بسيطة وآمنة ومتاحة في كل مكان',
    items: [
      {
        icon: '⚡',
        color: '#FFF8E1',
        iconColor: '#F9A825',
        title: 'معالجة سريعة وآمنة',
        desc: 'تتم معالجة ملفاتك على خوادم آمنة بتشفير SSL 256 بت. تُحذف الملفات تلقائياً بعد ساعة واحدة لحماية خصوصيتك.',
        points: ['تشفير SSL 256 بت', 'حذف تلقائي بعد ساعة', 'خوادم معتمدة ISO 27001'],
      },
      {
        icon: '🚀',
        color: '#E3F2FD',
        iconColor: '#1E88E5',
        title: 'لا يلزم التسجيل',
        desc: 'ابدأ استخدام جميع أدوات PDF فوراً دون إنشاء حساب. فقط ارفع ملفك واحصل على النتيجة — مجاناً تماماً.',
        points: ['لا حاجة لحساب', 'استخدام مجاني غير محدود', 'لا علامة مائية على المخرجات'],
      },
      {
        icon: '📱',
        color: '#E8F5E9',
        iconColor: '#43A047',
        title: 'يعمل على جميع الأجهزة',
        desc: 'يمكنك الوصول إلى جميع أدوات PDF من أي جهاز — سطح المكتب أو الجهاز اللوحي أو الهاتف المحمول.',
        points: ['سطح مكتب، لوحي ومحمول', 'جميع المتصفحات الرئيسية', 'لا حاجة لتثبيت برامج'],
      },
    ],
  },
};

export default function FeaturesSection({ lang }: FeaturesSectionProps) {
  const { title, subtitle, items } = features[lang];

  return (
    <section className="features-section section">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>

        <div className="features-grid">
          {items.map((item, i) => (
            <div key={i} className="feature-card animate-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div
                className="feature-icon-wrap"
                style={{ background: item.color }}
              >
                <span style={{ fontSize: '2rem' }}>{item.icon}</span>
              </div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
              <ul style={{ listStyle: 'none', marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {item.points.map((point, j) => (
                  <li
                    key={j}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#555' }}
                  >
                    <span style={{ color: item.iconColor, fontWeight: 'bold', fontSize: '1rem' }}>✓</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

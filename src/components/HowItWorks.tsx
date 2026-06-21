import type { Language } from '../App';

interface HowItWorksProps {
  lang: Language;
}

const content = {
  en: {
    title: 'How It Works',
    subtitle: 'Use any PDF tool in just 3 simple steps',
    steps: [
      {
        number: '1',
        emoji: '🔧',
        title: 'Choose Your Tool',
        desc: 'Browse our collection of 16+ free PDF tools and select the one that fits your needs — from converting to compressing.',
      },
      {
        number: '2',
        emoji: '📤',
        title: 'Upload Your File',
        desc: 'Drag & drop your PDF (or other file) into the upload area, or click to browse from your device or cloud storage.',
      },
      {
        number: '3',
        emoji: '📥',
        title: 'Download the Result',
        desc: 'Your file is processed instantly on secure servers. Download the result with one click — done in seconds!',
      },
    ],
  },
  ar: {
    title: 'كيف يعمل؟',
    subtitle: 'استخدم أي أداة PDF في 3 خطوات بسيطة',
    steps: [
      {
        number: '1',
        emoji: '🔧',
        title: 'اختر الأداة المناسبة',
        desc: 'تصفح مجموعتنا من أكثر من 16 أداة PDF مجانية واختر الأداة التي تناسب احتياجاتك — من التحويل إلى الضغط.',
      },
      {
        number: '2',
        emoji: '📤',
        title: 'ارفع ملفك',
        desc: 'اسحب ملف PDF (أو أي ملف آخر) وأفلته في منطقة التحميل، أو انقر لتصفح ملفاتك من جهازك أو التخزين السحابي.',
      },
      {
        number: '3',
        emoji: '📥',
        title: 'حمّل النتيجة',
        desc: 'تتم معالجة ملفك فوراً على خوادم آمنة. حمّل النتيجة بنقرة واحدة — ينتهي في ثوانٍ!',
      },
    ],
  },
};

export default function HowItWorks({ lang }: HowItWorksProps) {
  const { title, subtitle, steps } = content[lang];

  return (
    <section className="how-section section" id="how-it-works">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>

        <div className="steps-grid">
          {steps.map((step, i) => (
            <div key={i} className="step-card animate-in" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.emoji}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '20px',
          marginTop: '64px',
          padding: '28px 32px',
          background: 'linear-gradient(135deg, #f5f5f5, #eff7ff)',
          borderRadius: '20px',
          border: '1px solid #e0e0e0',
        }}>
          {[
            { icon: '🔒', label: lang === 'ar' ? 'تشفير SSL' : 'SSL Encrypted' },
            { icon: '🛡️', label: lang === 'ar' ? 'ملفاتك آمنة' : 'Your Files Are Safe' },
            { icon: '🚫', label: lang === 'ar' ? 'بدون إعلانات ضارة' : 'No Malware' },
            { icon: '⚡', label: lang === 'ar' ? 'معالجة فورية' : 'Instant Processing' },
            { icon: '♾️', label: lang === 'ar' ? 'مجاني دائماً' : 'Always Free' },
          ].map((badge, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', color: '#555', fontWeight: '500' }}>
              <span style={{ fontSize: '1.2rem' }}>{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

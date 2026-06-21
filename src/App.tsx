import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AdBanner from './components/AdBanner';
import ToolsGrid from './components/ToolsGrid';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';
import StatsSection from './components/StatsSection';
import Footer from './components/Footer';
import ToolPage from './components/ToolPage';
import './styles/main.css';

export type Language = 'en' | 'ar';

export interface Tool {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  color: string;
  bgColor: string;
  icon: string;
  category: string;
}

export const tools: Tool[] = [
  {
    id: 'pdf-to-word',
    title: 'PDF to Word',
    titleAr: 'PDF إلى Word',
    description: 'Convert PDF files to editable Word documents easily',
    descriptionAr: 'حوّل ملفات PDF إلى مستندات Word قابلة للتحرير بسهولة',
    color: '#E53935',
    bgColor: '#FFEBEE',
    icon: 'pdf-to-word',
    category: 'convert',
  },
  {
    id: 'word-to-pdf',
    title: 'Word to PDF',
    titleAr: 'Word إلى PDF',
    description: 'Convert Word documents to PDF format instantly',
    descriptionAr: 'حوّل مستندات Word إلى صيغة PDF فوراً',
    color: '#1E88E5',
    bgColor: '#E3F2FD',
    icon: 'word-to-pdf',
    category: 'convert',
  },
  {
    id: 'compress-pdf',
    title: 'Compress PDF',
    titleAr: 'ضغط PDF',
    description: 'Reduce PDF file size without losing quality',
    descriptionAr: 'قلّل حجم ملف PDF دون فقدان الجودة',
    color: '#F4511E',
    bgColor: '#FBE9E7',
    icon: 'compress',
    category: 'optimize',
  },
  {
    id: 'merge-pdf',
    title: 'Merge PDF',
    titleAr: 'دمج PDF',
    description: 'Combine multiple PDF files into one document',
    descriptionAr: 'ادمج عدة ملفات PDF في مستند واحد',
    color: '#43A047',
    bgColor: '#E8F5E9',
    icon: 'merge',
    category: 'organize',
  },
  {
    id: 'split-pdf',
    title: 'Split PDF',
    titleAr: 'تقسيم PDF',
    description: 'Split a PDF into multiple separate files',
    descriptionAr: 'قسّم ملف PDF إلى عدة ملفات منفصلة',
    color: '#8E24AA',
    bgColor: '#F3E5F5',
    icon: 'split',
    category: 'organize',
  },
  {
    id: 'edit-pdf',
    title: 'Edit PDF',
    titleAr: 'تحرير PDF',
    description: 'Edit text and images directly in your PDF',
    descriptionAr: 'حرّر النصوص والصور مباشرة في ملف PDF',
    color: '#F9A825',
    bgColor: '#FFFDE7',
    icon: 'edit',
    category: 'edit',
  },
  {
    id: 'pdf-to-jpg',
    title: 'PDF to JPG',
    titleAr: 'PDF إلى JPG',
    description: 'Convert PDF pages to high-quality JPG images',
    descriptionAr: 'حوّل صفحات PDF إلى صور JPG عالية الجودة',
    color: '#D81B60',
    bgColor: '#FCE4EC',
    icon: 'pdf-to-jpg',
    category: 'convert',
  },
  {
    id: 'jpg-to-pdf',
    title: 'JPG to PDF',
    titleAr: 'JPG إلى PDF',
    description: 'Convert JPG images to PDF documents quickly',
    descriptionAr: 'حوّل صور JPG إلى مستندات PDF بسرعة',
    color: '#00ACC1',
    bgColor: '#E0F7FA',
    icon: 'jpg-to-pdf',
    category: 'convert',
  },
  {
    id: 'protect-pdf',
    title: 'Protect PDF',
    titleAr: 'حماية PDF',
    description: 'Add password protection to your PDF files',
    descriptionAr: 'أضف حماية بكلمة مرور لملفات PDF الخاصة بك',
    color: '#424242',
    bgColor: '#F5F5F5',
    icon: 'protect',
    category: 'security',
  },
  {
    id: 'unlock-pdf',
    title: 'Unlock PDF',
    titleAr: 'فك تشفير PDF',
    description: 'Remove password protection from PDF files',
    descriptionAr: 'أزل الحماية بكلمة مرور من ملفات PDF',
    color: '#757575',
    bgColor: '#FAFAFA',
    icon: 'unlock',
    category: 'security',
  },
  {
    id: 'esign-pdf',
    title: 'eSign PDF',
    titleAr: 'توقيع PDF',
    description: 'Sign your PDF documents electronically',
    descriptionAr: 'وقّع مستندات PDF الخاصة بك إلكترونياً',
    color: '#C79A00',
    bgColor: '#FFF8E1',
    icon: 'esign',
    category: 'edit',
  },
  {
    id: 'rotate-pdf',
    title: 'Rotate Pages',
    titleAr: 'تدوير الصفحات',
    description: 'Rotate PDF pages to the correct orientation',
    descriptionAr: 'دوّر صفحات PDF إلى الاتجاه الصحيح',
    color: '#5E35B1',
    bgColor: '#EDE7F6',
    icon: 'rotate',
    category: 'organize',
  },
  {
    id: 'page-numbers',
    title: 'Page Numbers',
    titleAr: 'أرقام الصفحات',
    description: 'Add page numbers to your PDF documents',
    descriptionAr: 'أضف أرقام الصفحات إلى مستندات PDF الخاصة بك',
    color: '#6D4C41',
    bgColor: '#EFEBE9',
    icon: 'page-numbers',
    category: 'edit',
  },
  {
    id: 'watermark-pdf',
    title: 'Watermark PDF',
    titleAr: 'علامة مائية PDF',
    description: 'Add custom watermarks to your PDF files',
    descriptionAr: 'أضف علامات مائية مخصصة لملفات PDF الخاصة بك',
    color: '#00897B',
    bgColor: '#E0F2F1',
    icon: 'watermark',
    category: 'edit',
  },
  {
    id: 'pdf-to-ppt',
    title: 'PDF to PowerPoint',
    titleAr: 'PDF إلى PowerPoint',
    description: 'Convert PDF files to PowerPoint presentations',
    descriptionAr: 'حوّل ملفات PDF إلى عروض تقديمية PowerPoint',
    color: '#E64A19',
    bgColor: '#FBE9E7',
    icon: 'pdf-to-ppt',
    category: 'convert',
  },
  {
    id: 'excel-to-pdf',
    title: 'Excel to PDF',
    titleAr: 'Excel إلى PDF',
    description: 'Convert Excel spreadsheets to PDF format',
    descriptionAr: 'حوّل جداول Excel إلى صيغة PDF',
    color: '#2E7D32',
    bgColor: '#E8F5E9',
    icon: 'excel-to-pdf',
    category: 'convert',
  },
];

function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.style.fontFamily =
      lang === 'ar'
        ? "'Cairo', sans-serif"
        : "'Inter', sans-serif";
  }, [lang]);

  const handleToolClick = (tool: Tool) => {
    setSelectedTool(tool);
    setActivePage('tool');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setActivePage('home');
    setSelectedTool(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredTools = tools.filter((tool) => {
    const query = searchQuery.toLowerCase();
    return (
      tool.title.toLowerCase().includes(query) ||
      tool.titleAr.includes(query) ||
      tool.description.toLowerCase().includes(query)
    );
  });

  const [cookieAccepted, setCookieAccepted] = useState(() =>
    localStorage.getItem('cookies-accepted') === 'true'
  );
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookies-accepted', 'true');
    setCookieAccepted(true);
  };

  return (
    <div className={`app-root ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        {lang === 'ar'
          ? '🎉 جميع الأدوات مجانية بالكامل — لا تسجيل، لا علامة مائية!'
          : '🎉 All tools are completely free — no registration, no watermarks!'}
      </div>

      <Header
        lang={lang}
        setLang={setLang}
        activePage={activePage}
        setActivePage={setActivePage}
        onBack={handleBack}
      />

      {activePage === 'tool' && selectedTool ? (
        <ToolPage tool={selectedTool} lang={lang} onBack={handleBack} />
      ) : (
        <>
          <HeroSection
            lang={lang}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />

          {/* TOP HORIZONTAL AD BANNER */}
          <AdBanner type="horizontal" position="top" />

          <StatsSection lang={lang} />

          {/* SIDEBAR AD — visible on large screens */}
          <AdBanner type="sidebar" />

          <ToolsGrid
            lang={lang}
            tools={filteredTools}
            onToolClick={handleToolClick}
          />

          {/* BOTTOM HORIZONTAL AD BANNER */}
          <AdBanner type="horizontal" position="bottom" />

          <FeaturesSection lang={lang} />
          <HowItWorks lang={lang} />
        </>
      )}

      <Footer lang={lang} setActivePage={setActivePage} />

      {/* Cookie Banner */}
      {!cookieAccepted && (
        <div className="cookie-banner">
          <p>
            {lang === 'ar'
              ? '🍪 نستخدم ملفات تعريف الارتباط لتحسين تجربتك وعرض إعلانات مخصصة.'
              : '🍪 We use cookies to improve your experience and show personalized ads.'}
          </p>
          <button className="btn btn-primary" onClick={acceptCookies}>
            {lang === 'ar' ? 'موافق' : 'Accept'}
          </button>
          <button className="btn btn-ghost" style={{ color: '#888', background: 'rgba(255,255,255,0.05)', border: '1px solid #333' }} onClick={acceptCookies}>
            {lang === 'ar' ? 'رفض' : 'Decline'}
          </button>
        </div>
      )}

      {/* Back to Top */}
      {showTopBtn && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;

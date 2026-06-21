import { useState } from 'react';
import type { Language, Tool } from '../App';
import ToolIcon from './ToolIcon';
import AdBanner from './AdBanner';

interface ToolsGridProps {
  lang: Language;
  tools: Tool[];
  onToolClick: (tool: Tool) => void;
}

const categories = {
  en: [
    { key: 'all', label: 'All Tools' },
    { key: 'convert', label: 'Convert' },
    { key: 'organize', label: 'Organize' },
    { key: 'optimize', label: 'Optimize' },
    { key: 'edit', label: 'Edit' },
    { key: 'security', label: 'Security' },
  ],
  ar: [
    { key: 'all', label: 'كل الأدوات' },
    { key: 'convert', label: 'تحويل' },
    { key: 'organize', label: 'تنظيم' },
    { key: 'optimize', label: 'تحسين' },
    { key: 'edit', label: 'تحرير' },
    { key: 'security', label: 'الحماية' },
  ],
};

const t = {
  en: { title: 'All PDF Tools', subtitle: 'Everything you need to work with PDFs in one place — free & online', noResults: 'No tools found. Try a different search.' },
  ar: { title: 'جميع أدوات PDF', subtitle: 'كل ما تحتاجه للعمل مع ملفات PDF في مكان واحد — مجاناً وعبر الإنترنت', noResults: 'لم يتم العثور على أدوات. جرّب بحثاً آخر.' },
};

export default function ToolsGrid({ lang, tools, onToolClick }: ToolsGridProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const tx = t[lang];
  const cats = categories[lang];

  const filtered =
    activeCategory === 'all'
      ? tools
      : tools.filter((tool) => tool.category === activeCategory);

  // Insert in-feed ad every 6 tools
  const renderItems = () => {
    const items: React.ReactNode[] = [];
    filtered.forEach((tool, idx) => {
      items.push(
        <div
          key={tool.id}
          className="tool-card"
          style={{ '--card-color': tool.color } as React.CSSProperties}
          onClick={() => onToolClick(tool)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onToolClick(tool)}
          aria-label={lang === 'ar' ? tool.titleAr : tool.title}
        >
          <div
            className="tool-icon-wrap"
            style={{ backgroundColor: tool.bgColor }}
          >
            <ToolIcon icon={tool.icon} color={tool.color} size={32} />
          </div>
          <h3 className="tool-name">
            {lang === 'ar' ? tool.titleAr : tool.title}
          </h3>
          <p className="tool-desc">
            {lang === 'ar' ? tool.descriptionAr : tool.description}
          </p>
          <span className="tool-arrow">→</span>
        </div>
      );

      // Insert in-feed ad every 6 cards
      if ((idx + 1) % 6 === 0 && idx < filtered.length - 1) {
        items.push(
          <div key={`ad-${idx}`} style={{ gridColumn: '1 / -1' }}>
            {/* ================================================
                ADSENSE IN-FEED AD — Every 6 tools
                REPLACE WITH YOUR ADSENSE CODE
                ================================================ */}
            <AdBanner type="in-feed" />
          </div>
        );
      }
    });
    return items;
  };

  return (
    <section className="tools-section" id="tools">
      <div className="container">
        <div className="tools-header">
          <h2 className="section-title">{tx.title}</h2>
          <p className="section-subtitle">{tx.subtitle}</p>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {cats.map((cat) => (
            <button
              key={cat.key}
              className={`category-tab ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#999' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
            <p>{tx.noResults}</p>
          </div>
        ) : (
          <div className="tools-grid">{renderItems()}</div>
        )}
      </div>
    </section>
  );
}

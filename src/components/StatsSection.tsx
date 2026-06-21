import { useEffect, useState, useRef } from 'react';
import type { Language } from '../App';

interface StatsSectionProps {
  lang: Language;
}

const stats = {
  en: [
    { icon: '👥', value: 25000000, suffix: '+', label: 'Happy Users' },
    { icon: '📄', value: 500000000, suffix: '+', label: 'Files Processed' },
    { icon: '⭐', value: 4.9, suffix: '/5', label: 'Average Rating', decimal: true },
    { icon: '🌍', value: 190, suffix: '+', label: 'Countries Reached' },
  ],
  ar: [
    { icon: '👥', value: 25000000, suffix: '+', label: 'مستخدم سعيد' },
    { icon: '📄', value: 500000000, suffix: '+', label: 'ملف تمت معالجته' },
    { icon: '⭐', value: 4.9, suffix: '/5', label: 'متوسط التقييم', decimal: true },
    { icon: '🌍', value: 190, suffix: '+', label: 'دولة في العالم' },
  ],
};

function formatNumber(n: number, decimal?: boolean): string {
  if (decimal) return n.toFixed(1);
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1) + 'B';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(0) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K';
  return n.toString();
}

function useCountUp(target: number, duration: number = 2000, decimal?: boolean) {
  const [count, setCount] = useState(0);
  const ref = useRef(false);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(decimal ? parseFloat((eased * target).toFixed(1)) : Math.floor(eased * target));
      if (progress >= 1) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, [target, duration, decimal]);

  return count;
}

function StatCard({ stat }: { stat: typeof stats.en[0]; lang: Language }) {
  const count = useCountUp(stat.value, 2200, stat.decimal);
  return (
    <div className="stat-card animate-in">
      <div className="stat-icon">{stat.icon}</div>
      <div className="stat-value">
        {formatNumber(count, stat.decimal)}{stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export default function StatsSection({ lang }: StatsSectionProps) {
  const data = stats[lang];
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {data.map((stat, i) => (
            <StatCard key={i} stat={stat} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

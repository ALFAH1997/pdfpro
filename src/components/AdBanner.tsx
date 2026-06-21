interface AdBannerProps {
  type: 'horizontal' | 'sidebar' | 'in-feed';
  position?: 'top' | 'bottom';
}

export default function AdBanner({ type, position }: AdBannerProps) {
  if (type === 'sidebar') {
    return (
      <aside className="ad-banner-sidebar" aria-label="Advertisement">
        <div className="ad-sidebar-inner">
          {/* ================================================
              ADSENSE SIDEBAR AD (160x600)
              REPLACE THIS BLOCK WITH:
              <ins class="adsbygoogle"
                   style="display:block"
                   data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                   data-ad-slot="XXXXXXXXXX"
                   data-ad-format="auto"
                   data-full-width-responsive="true"></ins>
              <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
              ================================================ */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="8" fill="#e8eaf6" />
            <text x="18" y="22" textAnchor="middle" fontSize="14" fill="#7986cb">Ad</text>
          </svg>
          <p style={{ fontSize: '0.7rem', color: '#9fa8da', textAlign: 'center', lineHeight: 1.4 }}>
            AdSense<br />160×600<br />Sidebar
          </p>
        </div>
      </aside>
    );
  }

  if (type === 'in-feed') {
    return (
      <div className="in-feed-ad" aria-label="Advertisement">
        {/* ================================================
            ADSENSE IN-FEED AD (Responsive)
            REPLACE THIS BLOCK WITH:
            <ins class="adsbygoogle"
                 style="display:block"
                 data-ad-format="fluid"
                 data-ad-layout="in-article"
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="XXXXXXXXXX"></ins>
            <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
            ================================================ */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect width="28" height="28" rx="6" fill="#fce4ec" />
          <text x="14" y="18" textAnchor="middle" fontSize="11" fill="#f48fb1">Ad</text>
        </svg>
        <p style={{ fontSize: '0.72rem', color: '#f48fb1', textAlign: 'center', fontWeight: 600 }}>
          AdSense In-Feed Ad (Replace with your code)
        </p>
      </div>
    );
  }

  // Horizontal ad (top or bottom)
  const label = position === 'top' ? 'Top Leaderboard 728×90' : 'Bottom Leaderboard 728×90';
  const slotHint = position === 'top' ? 'TOP_SLOT_ID' : 'BOTTOM_SLOT_ID';

  return (
    <div className="ad-banner" aria-label="Advertisement">
      <div className="container">
        {/* ================================================
            ADSENSE HORIZONTAL LEADERBOARD AD (728×90 / Responsive)
            REPLACE THIS BLOCK WITH:
            <ins class="adsbygoogle"
                 style="display:block"
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="{slotHint}"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
            <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
            ================================================ */}
        <div className="ad-banner-inner" style={{ minHeight: position === 'top' ? 90 : 90 }}>
          <div className="ad-placeholder-content">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#e8eaf6" />
              <text x="16" y="20" textAnchor="middle" fontSize="12" fill="#7986cb">Ad</text>
            </svg>
            <span className="ad-code-hint">
              📋 AdSense {label} — Slot: {slotHint}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#9e9e9e' }}>
              Replace this placeholder with your Google AdSense code
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

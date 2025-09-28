import React, { useEffect } from 'react';

interface AdBannerProps {
  className?: string;
  adSlot?: string;
  adFormat?: string;
  responsive?: boolean;
}

const AdBanner: React.FC<AdBannerProps> = ({ 
  className = "",
  adSlot = import.meta.env.VITE_ADSENSE_SLOT_ID || "1234567890",
  adFormat = "auto",
  responsive = true
}) => {
  useEffect(() => {
    try {
      // Check if adsbygoogle is available and push the ad
      if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch (error) {
      console.log('AdSense error:', error);
    }
  }, []);

  // Don't render ads in development mode
  if (import.meta.env.DEV && !import.meta.env.VITE_ADSENSE_CLIENT_ID?.startsWith('ca-pub-')) {
    return (
      <div className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-4 text-center ${className}`}>
        <p className="text-gray-500 text-sm">📱 Ad Space (Development Mode)</p>
        <p className="text-xs text-gray-400 mt-1">Configure VITE_ADSENSE_CLIENT_ID in .env</p>
      </div>
    );
  }

  return (
    <div className={`ad-container ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={import.meta.env.VITE_ADSENSE_CLIENT_ID}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={responsive.toString()}
      />
    </div>
  );
};

export default AdBanner;

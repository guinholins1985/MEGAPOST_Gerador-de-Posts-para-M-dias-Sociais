import React, { useState } from 'react';
import type { GeneratedContent } from '../types';
import { Platform } from '../types';
import { PostCard } from './PostCard';
import { BlogIcon, LinkedInIcon, FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from './icons/PlatformIcons';

interface ResultsDisplayProps {
  content: GeneratedContent;
}

const platformConfig = {
  [Platform.Blog]: { icon: <BlogIcon />, contentKey: 'blog' as keyof GeneratedContent },
  [Platform.LinkedIn]: { icon: <LinkedInIcon />, contentKey: 'linkedin' as keyof GeneratedContent },
  [Platform.Facebook]: { icon: <FacebookIcon />, contentKey: 'facebook' as keyof GeneratedContent },
  [Platform.Instagram]: { icon: <InstagramIcon />, contentKey: 'instagram' as keyof GeneratedContent },
  [Platform.WhatsApp]: { icon: <WhatsAppIcon />, contentKey: 'whatsapp' as keyof GeneratedContent },
  [Platform.YouTube]: { icon: <YouTubeIcon />, contentKey: 'youtube' as keyof GeneratedContent },
};

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ content }) => {
  const [activeTab, setActiveTab] = useState<Platform>(Platform.Blog);
  
  const renderContent = () => {
    const contentKey = platformConfig[activeTab].contentKey;
    return (
      <PostCard
        key={activeTab}
        title={activeTab}
        content={content[contentKey]}
        icon={platformConfig[activeTab].icon}
      />
    );
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex justify-center border-b border-gray-700 flex-wrap">
        {Object.values(Platform).map((platform) => (
          <button
            key={platform}
            onClick={() => setActiveTab(platform)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none ${
              activeTab === platform
                ? 'border-b-2 border-blue-400 text-blue-300'
                : 'border-b-2 border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {platformConfig[platform].icon}
            {platform}
          </button>
        ))}
      </div>
      <div>{renderContent()}</div>
    </div>
  );
};
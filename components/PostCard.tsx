import React, { useState, useCallback } from 'react';

interface PostCardProps {
  title: string;
  content: string;
  icon: React.ReactNode;
}

export const PostCard: React.FC<PostCardProps> = ({ title, content, icon }) => {
  const [copyText, setCopyText] = useState('Copiar');

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(content).then(() => {
      setCopyText('Copiado!');
      setTimeout(() => setCopyText('Copiar'), 2000);
    });
  }, [content]);

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden animate-fade-in">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <span className="text-blue-400">{icon}</span>
            <h3 className="text-xl font-bold text-gray-200">{title}</h3>
          </div>
          <button
            onClick={handleCopy}
            className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 flex items-center gap-2 ${
              copyText === 'Copiado!'
                ? 'bg-green-600 text-white'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
            }`}
          >
            {copyText === 'Copiado!' ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
            {copyText}
          </button>
        </div>
        <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap selection:bg-blue-500/30">
          {content}
        </div>
      </div>
    </div>
  );
};

// Simple fade-in animation using Tailwind config (won't work directly but good practice)
// This is simulated with a CSS class in a real project's CSS file.
// For this single-file setup, we rely on the visual change.
const animationStyles = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;

// A way to inject styles in a React component if needed, though not ideal
const StyleInjector: React.FC = () => <style>{animationStyles}</style>;

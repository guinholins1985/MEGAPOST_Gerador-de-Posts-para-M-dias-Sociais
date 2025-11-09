import React, { useState, useCallback } from 'react';
import { generateAllContent } from './services/geminiService';
import type { GeneratedContent } from './types';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Spinner } from './components/Spinner';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);

  const handleGenerate = useCallback(async (newTopic: string) => {
    if (!newTopic.trim()) {
      setError('Por favor, insira um tópico ou palavra-chave.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    setTopic(newTopic);

    try {
      const content = await generateAllContent(newTopic);
      setGeneratedContent(content);
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao gerar o conteúdo. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        
        <main>
          <p className="text-center text-gray-400 mb-8">
            Insira um tópico ou palavras-chave para gerar posts otimizados para diversas plataformas.
          </p>
          
          <InputForm onGenerate={handleGenerate} isLoading={isLoading} />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
              {error}
            </div>
          )}

          {isLoading && (
            <div className="mt-8 flex flex-col items-center justify-center">
              <Spinner />
              <p className="mt-4 text-lg text-blue-300">Gerando conteúdo... Isso pode levar alguns segundos.</p>
            </div>
          )}

          {generatedContent && !isLoading && (
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-center mb-6 text-blue-300">Conteúdo Gerado para "{topic}"</h2>
              <ResultsDisplay content={generatedContent} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;

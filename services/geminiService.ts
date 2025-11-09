import { GoogleGenAI } from "@google/genai";
import type { GeneratedContent } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const prompts = {
  blog: (topic: string) => `Atue como um redator de conteúdo especialista em SEO. Escreva um post de blog completo, envolvente e otimizado para SEO, com cerca de 500-700 palavras, sobre o tema: '${topic}'. O post deve ter um título cativante em negrito, uma introdução, vários subtítulos usando markdown para tags H2, e uma conclusão com uma chamada para ação. Incorpore naturalmente palavras-chave relevantes relacionadas ao tópico. O tom deve ser informativo e de autoridade.`,
  linkedin: (topic: string) => `Atue como um gerente de mídias sociais profissional. Escreva um post para o LinkedIn com cerca de 150-200 palavras sobre o tema: '${topic}'. O post deve ser profissional, perspicaz e direcionado a um público de negócios. Comece com um gancho forte para prender a atenção, forneça valor e termine com uma pergunta para incentivar a discussão. Inclua de 3 a 5 hashtags profissionais relevantes.`,
  facebook: (topic: string) => `Atue como um gerente de mídias sociais criativo. Escreva um post para o Facebook com cerca de 100-150 palavras sobre o tema: '${topic}'. O tom deve ser amigável, conversacional e envolvente. Use emojis quando apropriado. Termine com uma pergunta ou uma chamada para ação para iniciar uma conversa.`,
  instagram: (topic:string) => `Atue como um influenciador de mídias sociais moderno. Escreva uma legenda de Instagram atraente para um post sobre: '${topic}'. A legenda deve ter em torno de 50-100 palavras, usar um tom envolvente e um pouco informal, e incluir emojis relevantes. Termine com uma forte chamada para ação ou uma pergunta. Forneça um bloco de 10-15 hashtags relevantes e populares no final.`,
  whatsapp: (topic: string) => `Atue como um especialista em comunicação rápida. Crie uma mensagem curta e impactante para o WhatsApp sobre '${topic}'. A mensagem deve ter no máximo 50 palavras, ser direta, usar emojis para aumentar o engajamento e terminar com um link genérico [seu link aqui] ou uma pergunta.`,
  youtube: (topic: string) => `Atue como um especialista em YouTube SEO. Para um vídeo sobre '${topic}', crie o seguinte, usando markdown:\n\n**Título:**\nUm título otimizado, curto e cativante (máximo de 70 caracteres).\n\n**Descrição:**\nUma descrição detalhada de 2 a 3 parágrafos, explicando o vídeo, incluindo palavras-chave secundárias e uma chamada para inscrição.\n\n**Tags:**\nUma lista de 10 a 15 tags relevantes (separadas por vírgulas), misturando termos de cauda curta e longa.`
};

async function generateSingleContent(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error('Error generating content:', error);
    return 'Não foi possível gerar o conteúdo para esta plataforma.';
  }
}

export async function generateAllContent(topic: string): Promise<GeneratedContent> {
  const [blog, linkedin, facebook, instagram, whatsapp, youtube] = await Promise.all([
    generateSingleContent(prompts.blog(topic)),
    generateSingleContent(prompts.linkedin(topic)),
    generateSingleContent(prompts.facebook(topic)),
    generateSingleContent(prompts.instagram(topic)),
    generateSingleContent(prompts.whatsapp(topic)),
    generateSingleContent(prompts.youtube(topic)),
  ]);

  return { blog, linkedin, facebook, instagram, whatsapp, youtube };
}
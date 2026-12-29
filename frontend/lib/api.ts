export type IntegrationRow = { id: string; label: string; configured: boolean; note?: string };
export type SearchRow = {
  keys: string[];
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

export const mediaUrl = (id: string) => '/media/' + encodeURIComponent(id);
export const isMediaUrl = (url: string) => /^\/media\/[\w.-]+$/.test(url);
export const leadsExportUrl = 'data:text/csv;charset=utf-8,name,email';

export async function askAssistant(data: FormData) {
  const question = String(data.get('question') ?? '')
    .trim()
    .toLowerCase();
  const language = data.get('language');
  const index = language === 'Hindi' ? 1 : language === 'Hinglish' ? 2 : 0;
  const topics: [RegExp, string, string, string][] = [
    [
      /support|help with|issue|bug|समस्या|मदद/,
      'Open Support and include the game name and device in your email.',
      'Support खोलें और ईमेल में गेम और डिवाइस का नाम लिखें।',
      'Support kholen aur email mein game aur device ka naam likhen.',
    ],
    [
      /consult|book|meeting|call|मीटिंग|कॉल/,
      'Use Booking to suggest a call time. The studio confirms by email.',
      'Booking में समय सुझाएँ। स्टूडियो ईमेल पर पुष्टि करेगा।',
      'Booking mein call ka time bhejen. Studio email se confirm karega.',
    ],
    [
      /contact|email|संपर्क/,
      'Use Contact to prepare a project email.',
      'प्रोजेक्ट के लिए Contact से ईमेल तैयार करें।',
      'Contact se project ka email taiyar karen.',
    ],
    [
      /services?|develop|build|website|cloud|बनवा|सेवा/,
      'See Services for web, app and game development.',
      'वेब, ऐप और गेम डेवलपमेंट के लिए Services देखें।',
      'Web, app aur game development ke liye Services dekhen.',
    ],
    [
      /game|play|ludo|quiz|rummy|गेम|खेल/,
      'Open Our games for LudoLion, QuizzyFox and RummyBee.',
      'Our games में LudoLion, QuizzyFox और RummyBee देखें।',
      'Our games mein LudoLion, QuizzyFox aur RummyBee dekhen.',
    ],
  ];
  const topic = topics.find(([pattern]) => pattern.test(question));
  return topic
    ? String(topic[index + 1])
    : [
        'Ask about games, services, support or booking a call.',
        'गेम, सेवाओं, सहायता या कॉल बुक करने के बारे में पूछें।',
        'Games, services, support ya call booking ke baare mein poochhen.',
      ][index];
}
function unavailable(): never {
  throw new Error('Administration is not connected.');
}
export const adminAction: (
  action: string,
  data: unknown,
) => Promise<{ message?: string }> = async () => unavailable();
export const updateFactor: (
  action: string,
  data: FormData,
) => Promise<{ secret?: string; codes?: string[]; disabled?: boolean }> = async () => unavailable();
export const checkIntegration: (feature: string) => Promise<string> = async () => unavailable();
export const searchReport: (data: FormData) => Promise<SearchRow[]> = async () => unavailable();

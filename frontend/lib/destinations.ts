import { safeUrl, textFields, type Content } from './content';
import { ludoLionStoreUrl } from './ludolion';
import { quizzyFoxStoreUrl } from './quizzyfox';

export const gameDestinations: Record<string, string> = {
  ludolion: ludoLionStoreUrl,
  quizzyfox: quizzyFoxStoreUrl,
  rummybee: '/games/#rummybee',
};

export function projectUrl(item: Content) {
  if (item.slug === 'studio-site') return '/';
  return gameDestinations[item.slug] ?? safeUrl(textFields(item.fields).external);
}

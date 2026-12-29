import { safeUrl, textFields, type Content } from './content';
import { ludoLionStoreUrl } from './ludolion';
import { quizzyFoxStoreUrl } from './quizzyfox';

export const gameDestinations: Record<string, string> = {
  ludolion: ludoLionStoreUrl,
  quizzyfox: quizzyFoxStoreUrl,
  rummybee: '/games/#rummybee',
};

export function gameAvailability(item: Content) {
  const fields = textFields(item.fields);
  const defaultPlay = safeUrl(gameDestinations[item.slug], ['play.google.com']);
  const status = ['Live', 'Coming Soon', 'In Development', 'Temporarily Unavailable'].includes(
    fields.status,
  )
    ? fields.status
    : defaultPlay
      ? 'Live'
      : 'Availability to be announced';
  const live = status === 'Live';
  const play = live ? safeUrl(fields.googlePlay || defaultPlay, ['play.google.com']) : undefined;
  const apple = live ? safeUrl(fields.appStore, ['apps.apple.com']) : undefined;
  return {
    status,
    play,
    apple,
    showAppleSoon: Boolean(live && defaultPlay && !apple),
    showQr: Boolean(play && play === defaultPlay),
  };
}

export function projectUrl(item: Content) {
  if (item.slug === 'studio-site') return '/';
  return gameDestinations[item.slug] ?? safeUrl(textFields(item.fields).external);
}

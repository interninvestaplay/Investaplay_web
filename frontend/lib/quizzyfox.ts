export const quizzyFoxStoreUrl = 'https://play.google.com/store/apps/details?id=com.quizzyfox.game&pcampaignid=web_share';
export const quizzyFoxIcon = '/quizzyfox/icon.png';
export const quizzyFoxQr = '/quizzyfox/google-play-qr.png';
export const quizzyFoxScreenshots = [
  ['home','Home'],
  ['quiz','Quiz battle'],
  ['leaderboard','Leaderboard'],
  ['reward','Daily rewards'],
  ['profile','Player profile'],
].map(([name,caption])=>({src:'/quizzyfox/'+name+'.jpeg',caption,width:720,height:1600}));

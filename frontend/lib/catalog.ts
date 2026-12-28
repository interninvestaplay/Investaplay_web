import type {Content} from './content';
import {ludoLionSummary} from './ludolion';

const services = [
  ['custom-software','Custom Software Development','Build','Software shaped around how your business works.','Technical discovery,Internal tools,System architecture,Legacy modernisation'],
  ['mobile-apps','Mobile App Development','Build','Considered mobile products for iOS and Android.','Cross-platform development,App release,Performance'],
  ['web-development','Web Development','Build','Accessible websites and web applications built for speed.','Marketing sites,Web applications,Commerce,Content management'],
  ['ui-ux-design','UI/UX and Product Design','Design','Research-led design for clear, confident digital experiences.','Research,Interface design,Design systems,Prototyping'],
  ['game-development','2D & 3D Game Development','Play','Playable prototypes and full games in 2D and 3D.','2D gameplay,3D environments,Game mechanics,Board games,Card games,Multiplayer'],
  ['ar-vr-development','AR & VR Development','Build','Augmented reality apps and virtual reality experiences.','Augmented reality (AR),Virtual reality (VR),Interactive 3D demos,Virtual walkthroughs'],
  ['cloud-backend','Cloud and Backend Engineering','Engineer','Infrastructure and backend systems designed for reliability.','Databases,Caching,Cloud architecture,Monitoring'],
  ['api-integration','API and System Integration','Engineer','Connect the tools your business already runs on.','APIs,Third-party integrations,Data migration'],
  ['maintenance','Product Maintenance and Support','Care','Ongoing improvements and support after launch.','Updates,Security patching,Performance'],
];
const rummySummary='Draw a card, choose what to discard and arrange your hand into sets and sequences in RummyBee, our mobile rummy game.';
const games = [
  ['ludolion','LudoLion','Social & Board Gaming',ludoLionSummary],
  ['quizzyfox','QuizzyFox','Knowledge & Interactive Experiences','Challenge friends, practice against an AI bot or join the daily quiz to climb the leaderboard.'],
  ['rummybee','RummyBee','Digital Card Gaming',rummySummary],
];

const questions=[
    ['start-a-project','How do I start a project?','Use the contact form to share your project goals, timeline and estimated budget.'],
    ['book-a-consultation','How do I book a consultation?','Choose a date and time on the consultation page when availability is listed.'],
    ['find-game-downloads','Where do I find game download links?','Visit the game page. Official store links appear when a game is live and a verified link has been published.'],
  ];

function row(kind:string,slug:string,title:string,category:string,summary:string,fields={},tags:string[]=[],body=''):Content {
  const date='2026-01-01T00:00:00Z';
  return {id:kind.toLowerCase()+'-'+slug,kind,slug,title,category,summary,fields,tags,body,
    published:true,position:0,createdAt:date,updatedAt:date,publishAt:null,seoTitle:'',seoDescription:''};
}
export const catalog=[
  row('PAGE','about','Investaplay Studios','',
    'We build websites, apps and custom software for clients like Terracrest Properties. Under our own label, PlayzyFox, we make and run mobile games including LudoLion and QuizzyFox.'),
  row('PAGE','privacy','Privacy Policy','',
    'How Investaplay Studios handles information on this website.',
    {},[],
    '<h2>Overview</h2><p>Investaplay Studios respects your privacy. This static website is designed to present our engineering services, portfolio, and PlayzyFox games without invasive tracking.</p>'
    +'<h2>Information you share</h2><p>When you contact us directly by email or other published channels, we use the details you provide solely to respond to your enquiry, prepare project proposals, or coordinate consultations. The interactive forms on this preview site operate in local demonstration mode and do not transmit or store personal data on a server.</p>'
    +'<h2>Cookies and analytics</h2><p>By default, this site does not set advertising cookies or third-party tracking scripts. Your browser may store temporary session state (such as demo preview flags) strictly in local session storage.</p>'
    +'<h2>Your rights and contact</h2><p>If you have questions about how your information is handled or wish to request updates or deletion of correspondence, please reach out via our <a href="/contact">contact page</a>.</p>'),
  row('PAGE','terms','Terms and Conditions','',
    'Terms governing the use of the Investaplay Studios website and materials.',
    {},[],
    '<h2>Use of this website</h2><p>By accessing this website, you agree to use its content for lawful informational and business-enquiry purposes only. You must not attempt to disrupt, scrape abusively, or misrepresent any part of the site.</p>'
    +'<h2>Intellectual property</h2><p>All trademarks, studio branding, PlayzyFox game titles (including LudoLion, QuizzyFox, and RummyBee), visual assets, and written materials on this site belong to Investaplay Studios or their respective licensors unless otherwise stated.</p>'
    +'<h2>Project estimates and timelines</h2><p>Any figures shown on our service pages or proposals are indicative ranges for planning purposes and do not constitute a binding quote or contract. Formal project scope, pricing, and delivery terms are agreed in writing.</p>'
    +'<h2>External links</h2><p>Links to third-party platforms (such as app stores or client websites) are provided for convenience. Investaplay Studios is not responsible for the content or practices of external sites.</p>'
    +'<h2>Contact</h2><p>Questions regarding these terms can be sent through our <a href="/contact">contact page</a>.</p>'),
  ...services.map(([slug,title,category,summary,capabilities])=>row('SERVICE',slug,title,category,summary,{capabilities})),
  ...games.map(([slug,title,category,summary])=>row('GAME',slug,title,category,summary)),
  ...questions.map(([slug,title,summary])=>row('FAQ',slug,title,'Support',summary)),
  row('PROJECT','ludolion','LudoLion','Gaming',ludoLionSummary,{services:'game-development,mobile-apps',technologies:'Unity'}),
  row('PROJECT','quizzyfox','QuizzyFox','Gaming','Challenge friends to a timed quiz or practice against an AI opponent.',{services:'game-development,mobile-apps'}),
  row('PROJECT','rummybee','RummyBee','Gaming',rummySummary,{services:'game-development,mobile-apps'}),
  row('PROJECT','terracrest-property-search','Terracrest | Buy, Sell & Rent','Real Estate',
    'A property search website for people looking to buy, sell or rent a home.',
    {client:'Terracrest Properties',services:'web-development',external:'https://terracrestproperties.in/'}),
  row('PROJECT','terracrest-project-revival','Terracrest | Land & Partnerships','Real Estate',
    'A website for landowners and developers exploring land sales, joint ventures and stalled project revival.',
    {client:'Terracrest Properties',services:'web-development',external:'https://www.terracrestproperties.com/'}),
  row('PROJECT','studio-site','Studio website','Technology','A responsive portfolio for our games and services.',{services:'web-development,ui-ux-design',technologies:'Next.js, SVG'}),
  row('ARTICLE','board-design','Designing for small screens','Design','How we test a game board for readability.',{author:'Studio team'},['mobile','games'],'<p>Start with the smallest phone you support. Draw the board at actual size, then cover a piece with your thumb. Can you still see where it can move? Highlight those spaces before the player starts dragging.</p>'),
];

type Example = {
  title: string;
  image: string;
  href: string;
  note: string;
};

type Scope = {
  tasks: [string, string][];
  example: Example;
};

export const scopes: Record<string, Scope> = {
  'rajesh-chaudhary': {
    tasks: [
      [
        'Define the first release',
        'Identify the customer, the problem they need to solve and the one action that would make a first release useful.',
      ],
      [
        'Set priorities',
        'Separate launch essentials from later ideas so you can see what a change in scope would mean for delivery.',
      ],
      [
        'Plan review points',
        'Agree who makes each decision and what your team should be able to try at each review.',
      ],
    ],
    example: {
      title: 'Terracrest Properties',
      image: '/work/land.webp',
      href: 'https://www.terracrestproperties.com/',
      note: 'A landowner considering a joint venture has different questions from a home buyer. Terracrest gives those audiences separate websites and enquiry paths.',
    },
  },
  'rohit-kumar': {
    tasks: [
      [
        'Map the system',
        'Trace a customer action from the screen to the data it needs. Identify existing systems the new product must connect to.',
      ],
      [
        'Plan the build',
        'Break the first release into working features and pinpoint the technical decisions that could hold up delivery.',
      ],
      [
        'Prepare for handover',
        'Define what needs testing before release and document how the team can maintain the application afterwards.',
      ],
    ],
    example: {
      title: 'Terracrest property search',
      image: '/work/buy.webp',
      href: 'https://terracrestproperties.in/',
      note: 'Follow a property search from the choice to buy or rent through to an enquiry. Each step depends on carrying the right listing information forward.',
    },
  },
  'vishal-yadav': {
    tasks: [
      [
        'Prototype a game loop',
        'Turn the rules of a round into a playable Unity build. Try the controls and pacing before committing to final artwork.',
      ],
      [
        'Make each move readable',
        'Show which moves are available, whose turn it is and how a player action changes the board.',
      ],
      [
        'Test unusual turns',
        'Walk through blocked moves, bonus turns and the final winning move to check that the game resolves each situation correctly.',
      ],
    ],
    example: {
      title: 'LudoLion',
      image: '/ludolion/3.webp',
      href: '/games/ludolion/#app-screens',
      note: 'Look at the board on a phone. Several pieces can share a small area, so the next player needs to spot their options quickly.',
    },
  },
  'najmul-ansari': {
    tasks: [
      [
        'Sketch the user journey',
        'Map the steps between the first screen and a completed task, including what users see when something goes wrong.',
      ],
      [
        'Design for small screens',
        'Arrange text, controls and feedback so the most important action stays easy to find on a phone.',
      ],
      [
        'Build the interaction',
        'Turn the design into working screens with visible feedback for taps, loading and completed actions.',
      ],
    ],
    example: {
      title: 'QuizzyFox',
      image: '/quizzyfox/quiz.jpeg',
      href: '/games/quizzyfox/#app-screens',
      note: 'The question and four answers take centre stage. The timer sits above them and the lifelines stay within reach below.',
    },
  },
  'manish-pandey': {
    tasks: [
      [
        'Define feature behaviour',
        'Translate a request into specific actions, expected results and cases the application needs to handle.',
      ],
      [
        'Build a working feature',
        'Connect inputs, validation and saved results so you can try an entire task in one review.',
      ],
      [
        'Check changes',
        'Reproduce reported issues and check that a fix still works alongside the other features people use.',
      ],
    ],
    example: {
      title: 'QuizzyFox player profile',
      image: '/quizzyfox/profile.jpeg',
      href: '/games/quizzyfox/#app-screens',
      note: 'A single profile brings together level progress, victories and badges. A useful review question is what should change after the next match.',
    },
  },
};

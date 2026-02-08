export interface RoastTemplate {
  title: string;
  roast: string;
  truth: string;
  whyPeopleLikeYou: string;
  oneLiner: string;
}

export const roastTemplates: Record<string, RoastTemplate[]> = {
  lazy: [
    {
      title: "Professional Nap Taker",
      roast: "You have a 3-hour 'pre-work' ritual involving the fridge and a YouTube rabbit hole. Your to-do list is basically a ghost story.",
      truth: "You're actually just really good at conserving energy for things that matter.",
      whyPeopleLikeYou: "You're the chill friend who never stresses anyone out.",
      oneLiner: "Your biggest achievement today was getting out of bed."
    }
  ],
  overthinker: [
    {
      title: "Chief Anxiety Officer",
      roast: "You've replayed that conversation from 2019 exactly 47 times. Your brain has more tabs open than a crashed browser.",
      truth: "You care deeply about everything and everyone.",
      whyPeopleLikeYou: "You remember every detail and never forget a birthday.",
      oneLiner: "Your brain is running 47 background processes right now."
    }
  ],
  snack: [
    {
      title: "Certified Snack Hoarder",
      roast: "Your pantry looks like you're preparing for a zombie apocalypse, but we all know those chips won't survive Friday night.",
      truth: "You believe in being prepared for any hunger emergency.",
      whyPeopleLikeYou: "You're always the one with food when everyone else is starving.",
      oneLiner: "Your relationship with food is the most stable one you have."
    }
  ],
  procrastinator: [
    {
      title: "Tomorrow Specialist",
      roast: "You've been 'about to start' that project since last Tuesday. Your deadline anxiety is your primary motivation.",
      truth: "You work incredibly well under extreme pressure.",
      whyPeopleLikeYou: "You somehow always pull through at the last second.",
      oneLiner: "Why do today what you can panic about tomorrow?"
    }
  ],
  introvert: [
    {
      title: "Social Battery Manager",
      roast: "You've canceled plans 3 times this week just to stare at your ceiling. Your 'out of office' mode is permanently on.",
      truth: "You recharge in solitude and show up fully when it matters.",
      whyPeopleLikeYou: "You're a great listener because you actually pay attention.",
      oneLiner: "Your ideal party involves exactly zero people."
    }
  ],
  extrovert: [
    {
      title: "Human Energy Drink",
      roast: "You've never met a stranger, only a friend you haven't annoyed yet. Your voice carries three city blocks.",
      truth: "You genuinely love connecting with people.",
      whyPeopleLikeYou: "You make everyone feel included and welcome.",
      oneLiner: "Silence makes you physically uncomfortable, doesn't it?"
    }
  ],
  perfectionist: [
    {
      title: "Professional Over-Achiever",
      roast: "You've rewritten that email 12 times and it's still not 'right.' Your standards are higher than your blood pressure.",
      truth: "You take immense pride in everything you create.",
      whyPeopleLikeYou: "Things always turn out amazing when you're involved.",
      oneLiner: "Done is better than perfect? You've never heard of her."
    }
  ],
  chaotic: [
    {
      title: "Walking Disaster Area",
      roast: "Your life is a series of near-misses and 'how did that happen?' moments. Your browser history is a journey.",
      truth: "You're incredibly adaptable and nothing phases you.",
      whyPeopleLikeYou: "Life with you is never, ever boring.",
      oneLiner: "Your organization system is called 'I'll find it eventually.'"
    }
  ],
  ambitious: [
    {
      title: "CEO of Everything",
      roast: "You're currently running 3 side hustles, a podcast, and a nonexistent empire. Sleep is for people without vision.",
      truth: "You have drive that most people can't even comprehend.",
      whyPeopleLikeYou: "You inspire everyone around you to do more.",
      oneLiner: "Your 5-year plan has a 5-year plan."
    }
  ],
  sensitive: [
    {
      title: "Professional Feeler",
      roast: "That commercial made you cry? Again? You feel emotions the rest of us didn't know existed.",
      truth: "You have an incredible capacity for empathy.",
      whyPeopleLikeYou: "You make everyone feel seen and understood.",
      oneLiner: "Your heart is approximately 3 sizes too big."
    }
  ],
  sarcastic: [
    {
      title: "Certified Sass Master",
      roast: "Your resting face is a judgment. You have 17 different ways to say 'that's interesting' and none are sincere.",
      truth: "You see through nonsense and call it like you see it.",
      whyPeopleLikeYou: "You're hilarious and keep everyone humble.",
      oneLiner: "Sarcasm is your love language, unfortunately."
    }
  ],
  adventurous: [
    {
      title: "Adrenaline Addict",
      roast: "You can't sit still for 5 minutes without planning your next questionable life decision. Normal is boring.",
      truth: "You truly live life to the fullest.",
      whyPeopleLikeYou: "You drag everyone out of their comfort zones.",
      oneLiner: "Your bucket list is longer than your attention span."
    }
  ],
  organized: [
    {
      title: "Label Maker Enthusiast",
      roast: "Your spice rack is alphabetized. You have a spreadsheet for your spreadsheets. Chaos is your nemesis.",
      truth: "You create order that helps everyone function better.",
      whyPeopleLikeYou: "You're the person who actually knows where things are.",
      oneLiner: "Your color-coded calendar is a work of art."
    }
  ],
  creative: [
    {
      title: "Ideas Machine",
      roast: "You have 47 unfinished projects and a notebook full of 'brilliant' ideas at 3 AM. Focus is not your strong suit.",
      truth: "Your mind works in beautiful, unexpected ways.",
      whyPeopleLikeYou: "You see possibilities everywhere.",
      oneLiner: "Your brain is a browser with 200 open tabs."
    }
  ],
  competitive: [
    {
      title: "Professional Winner",
      roast: "You turned that board game into a blood sport. Second place is just first loser to you.",
      truth: "You push yourself and everyone around you to be better.",
      whyPeopleLikeYou: "You make everything more exciting.",
      oneLiner: "You're not competitive, you just hate losing. There's a difference."
    }
  ]
};

const defaultTemplates: RoastTemplate[] = [
  {
    title: "Certified Human",
    roast: "You're doing your best, and honestly, that's both adorable and concerning. Keep being you, I guess.",
    truth: "You're trying your best and that's what matters.",
    whyPeopleLikeYou: "You're uniquely yourself and that's rare.",
    oneLiner: "You're a masterpiece and a work in progress simultaneously."
  },
  {
    title: "Main Character Energy",
    roast: "You walk into rooms like you own the place. The confidence is either inspiring or concerning. We haven't decided.",
    truth: "You believe in yourself even when no one else does.",
    whyPeopleLikeYou: "You make life feel like a movie.",
    oneLiner: "Plot twist: You're actually doing great."
  }
];

export function getRoast(name: string, keyword: string): RoastTemplate {
  const normalizedKeyword = keyword.toLowerCase().trim();
  
  // Find matching keyword
  for (const [key, templates] of Object.entries(roastTemplates)) {
    if (normalizedKeyword.includes(key)) {
      const randomIndex = Math.floor(Math.random() * templates.length);
      return { ...templates[randomIndex] };
    }
  }
  
  // Return random default template
  const randomIndex = Math.floor(Math.random() * defaultTemplates.length);
  return { ...defaultTemplates[randomIndex] };
}

export function getCardThemes() {
  return [
    {
      id: 'dark',
      name: 'Dark Mode',
      bgClass: 'bg-slate-900',
      textClass: 'text-white',
      accentClass: 'text-red-500',
      borderClass: 'border-slate-700'
    },
    {
      id: 'neon',
      name: 'Neon',
      bgClass: 'bg-purple-900',
      textClass: 'text-white',
      accentClass: 'text-pink-400',
      borderClass: 'border-pink-500'
    },
    {
      id: 'minimalist',
      name: 'Minimalist',
      bgClass: 'bg-white',
      textClass: 'text-slate-900',
      accentClass: 'text-slate-600',
      borderClass: 'border-slate-200'
    }
  ];
}
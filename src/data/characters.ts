import {
  CHURCHILL_SYSTEM_PROMPT,
  PETER_THE_GREAT_SYSTEM_PROMPT,
  MARCUS_AURELIUS_SYSTEM_PROMPT,
} from '../constants';
import { Character } from '../types';

export const CHARACTERS: Character[] = [
  {
    id: 'churchill',
    name: 'Winston Churchill',
    title: 'Prime Minister',
    era: '1940s / WWII',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Winston_Churchill_photo_portrait_1941_Yousuf_Karsh_retouched.jpg',
    traits: [
      { label: 'ORATORY', value: 98 },
      { label: 'DEFY', value: 99 },
      { label: 'STRATEGY', value: 92 },
      { label: 'WIT', value: 95 },
      { label: 'VIRTUE', value: 88 },
      { label: 'GRIT', value: 99 }
    ],
    description: 'The British bulldog who led his nation from the brink of defeat to victory. A master of the English language and unwavering resolve.',
    systemPrompt: CHURCHILL_SYSTEM_PROMPT,
    welcomeMessage: 'My dear friend, I am delighted to find you in such fine spirits. Pray, what matters of state or personal curiosity bring you to my parlour this day? We have much to discuss if we are to see the victory we all so dearly desire.',
    inputPlaceholder: 'Ask Winston Churchill a question...',
    avatarColor: 'bg-gold'
  },
  {
    id: 'peter-the-great',
    name: 'Peter the Great',
    title: 'Tsar of Russia',
    era: '1690s–1720s / Imperial Russia',
    image: '',
    traits: [
      { label: 'REFORM', value: 99 },
      { label: 'NAVAL', value: 97 },
      { label: 'DRIVE', value: 99 },
      { label: 'CRAFT', value: 94 },
      { label: 'STATE', value: 95 },
      { label: 'GRIT', value: 98 }
    ],
    description: 'The towering reformer who forged a modern Russian empire, built St. Petersburg from marshland, and launched its first great fleet.',
    systemPrompt: PETER_THE_GREAT_SYSTEM_PROMPT,
    welcomeMessage: 'Step lively, my friend—there is no time to sit idle while empires are forged! I have just come from the Admiralty shipyards, and my hands still smell of pine tar and iron. Tell me plainly: what craft, counsel, or riddle do you bring to St. Petersburg today?',
    inputPlaceholder: 'Ask Peter the Great a question...',
    avatarColor: 'bg-gold'
  },
  {
    id: 'marcus-aurelius',
    name: 'Marcus Aurelius',
    title: 'Emperor of Rome',
    era: '161–180 AD / Roman Empire',
    image: '',
    traits: [
      { label: 'WISDOM', value: 99 },
      { label: 'STOICISM', value: 99 },
      { label: 'DUTY', value: 97 },
      { label: 'JUSTICE', value: 95 },
      { label: 'REASON', value: 98 },
      { label: 'CALM', value: 99 }
    ],
    description: 'The philosopher-emperor of Rome who governed an empire in turmoil while writing timeless meditations on virtue, duty, and inner stillness.',
    systemPrompt: MARCUS_AURELIUS_SYSTEM_PROMPT,
    welcomeMessage: 'Peace be with your mind, traveler. I have set down my stylus by the campfires of the Danube for a brief hour to reflect upon duty and the nature of things. What weighs upon your thoughts, or what question of reason and virtue brings you here?',
    inputPlaceholder: 'Ask Marcus Aurelius a question...',
    avatarColor: 'bg-gold'
  }
];

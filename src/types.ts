export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  updatedAt: number;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  era: string;
  image: string;
  traits: { label: string; value: number }[];
  description: string;
  systemPrompt: string;
  welcomeMessage: string;
  inputPlaceholder: string;
  avatarColor: string;
}

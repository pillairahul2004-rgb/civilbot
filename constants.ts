
import { Message } from './types';

export const INITIAL_MESSAGE: Message = {
  id: 'initial-message',
  sender: 'bot',
  text: "Hello! I'm CivBot, your Civil Engineering Learning Buddy. How can I help you today? You can ask me to perform calculations, explain concepts, or visualize data. Try one of the examples below!",
};

export const SAMPLE_PROMPTS: string[] = [
  "Calculate and show diagrams for a 6m simply supported beam with 12 kN/m UDL.",
  "Plot a rainfall-runoff graph for C=0.6, i=75 mm/hr, A=2.5 km².",
  "Find the ultimate bearing capacity for a 2m square footing on sandy soil (φ=30°, γ=18 kN/m³, c=0)."
];

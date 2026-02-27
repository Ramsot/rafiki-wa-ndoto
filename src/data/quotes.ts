export interface Quote {
  id: string;
  text: string;
  author: string;
  category?: string;
}

export const inspirationalQuotes: Quote[] = [
  { id: '1', text: "Every child is an artist. The problem is how to remain an artist once we grow up.", author: "Pablo Picasso", category: "creativity" },
  { id: '2', text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "dreams" },
  { id: '3', text: "It takes a village to raise a child.", author: "African Proverb", category: "community" },
  { id: '4', text: "Education is the most powerful weapon which you can use to change the world.", author: "Nelson Mandela", category: "education" },
  { id: '5', text: "We make a living by what we get, but we make a life by what we give.", author: "Winston Churchill", category: "giving" },
  { id: '6', text: "There can be no keener revelation of a society's soul than the way in which it treats its children.", author: "Nelson Mandela", category: "society" },
  { id: '7', text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "action" },
  { id: '8', text: "Kindness is the language which the deaf can hear and the blind can see.", author: "Mark Twain", category: "kindness" }
];

export const swahiliQuotes: Quote[] = [
  { id: 's1', text: "Elimu ni ufunguo wa maisha.", author: "Methali ya Kiswahili", category: "elimu" },
  { id: 's2', text: "Umoja ni nguvu, utengano ni udhaifu.", author: "Methali ya Kiswahili", category: "umoja" },
  { id: 's3', text: "Haba na haba hujaza kibaba.", author: "Methali ya Kiswahili", category: "uvumilivu" },
  { id: 's4', text: "Mtu ni watu.", author: "Methali ya Kiswahili", category: "jamii" },
  { id: 's5', text: "Kutoa ni moyo, si utajiri.", author: "Methali ya Kiswahili", category: "utoaji" }
];

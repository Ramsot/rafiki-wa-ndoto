import { Quote, inspirationalQuotes, swahiliQuotes } from '@/data/quotes';

export class InspirationService {
  private static CACHE_KEY = 'daily_inspiration';
  private static CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

  static async getDailyQuote(language: 'en' | 'sw' = 'en'): Promise<Quote> {
    try {
      // Check cache first
      const cached = localStorage.getItem(this.CACHE_KEY);
      if (cached) {
        const { quote, timestamp, lang } = JSON.parse(cached);
        if (Date.now() - timestamp < this.CACHE_EXPIRY && lang === language) {
          return quote;
        }
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const quotes = language === 'sw' ? swahiliQuotes : inspirationalQuotes;
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

      // Cache the result
      localStorage.setItem(this.CACHE_KEY, JSON.stringify({
        quote: randomQuote,
        timestamp: Date.now(),
        lang: language
      }));

      return randomQuote;
    } catch (error) {
      console.error('Error fetching quote:', error);
      // Fallback quote
      return {
        id: 'fallback',
        text: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
      };
    }
  }

  static async refreshQuote(language: 'en' | 'sw' = 'en'): Promise<Quote> {
    localStorage.removeItem(this.CACHE_KEY);
    return this.getDailyQuote(language);
  }
}

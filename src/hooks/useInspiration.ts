import { useState, useEffect, useCallback } from 'react';
import { Quote } from '@/data/quotes';
import { InspirationService } from '@/services/InspirationService';
import { usePortfolio } from '@/context/PortfolioContext';

export function useInspiration() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { language } = usePortfolio();

  const fetchQuote = useCallback(async (refresh = false) => {
    try {
      setLoading(true);
      setError(null);
      const data = refresh 
        ? await InspirationService.refreshQuote(language)
        : await InspirationService.getDailyQuote(language);
      setQuote(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch quote'));
    } finally {
      setLoading(false);
    }
  }, [language]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return {
    quote,
    loading,
    error,
    refresh: () => fetchQuote(true)
  };
}

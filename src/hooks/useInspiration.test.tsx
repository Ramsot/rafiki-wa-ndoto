import { renderHook, act, waitFor } from '@testing-library/react';
import { useInspiration } from './useInspiration';
import { InspirationService } from '../services/InspirationService';
import { PortfolioProvider } from '../context/PortfolioContext';
import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock the InspirationService
vi.mock('../services/InspirationService', () => ({
  InspirationService: {
    getDailyQuote: vi.fn(),
    refreshQuote: vi.fn(),
  },
}));

// Wrapper to provide context
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <PortfolioProvider>{children}</PortfolioProvider>
);

describe('useInspiration Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch quote on mount', async () => {
    const mockQuote = { id: '1', text: 'Test quote', author: 'Author' };
    (InspirationService.getDailyQuote as any).mockResolvedValue(mockQuote);

    const { result } = renderHook(() => useInspiration(), { wrapper });

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.quote).toEqual(mockQuote);
    expect(result.current.error).toBeNull();
  });

  it('should handle errors gracefully', async () => {
    (InspirationService.getDailyQuote as any).mockRejectedValue(new Error('Fetch error'));

    const { result } = renderHook(() => useInspiration(), { wrapper });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeTruthy();
    expect(result.current.quote).toBeNull();
  });

  it('should refresh quote when requested', async () => {
    const initialQuote = { id: '1', text: 'Initial', author: 'A' };
    const newQuote = { id: '2', text: 'New', author: 'B' };
    
    (InspirationService.getDailyQuote as any).mockResolvedValue(initialQuote);
    (InspirationService.refreshQuote as any).mockResolvedValue(newQuote);

    const { result } = renderHook(() => useInspiration(), { wrapper });

    await waitFor(() => {
      expect(result.current.quote).toEqual(initialQuote);
    });

    act(() => {
      result.current.refresh();
    });

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.quote).toEqual(newQuote);
    });
  });
});

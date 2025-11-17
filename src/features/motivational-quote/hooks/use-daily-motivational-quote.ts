import { useEffect, useState } from 'react';
import { useMotivationalQuote } from '../api/get-motivational-quote';

const STORAGE_KEY = 'motivational-quote-daily';
const STORAGE_DATE_KEY = 'motivational-quote-date';

const getTodayDateString = (): string => {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(today.getDate()).padStart(2, '0')}`;
};

const getStoredQuote = (): { quote: string; date: string } | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const storedDate = localStorage.getItem(STORAGE_DATE_KEY);

    if (!stored || !storedDate) {
      return null;
    }

    return {
      quote: stored,
      date: storedDate,
    };
  } catch {
    return null;
  }
};

const setStoredQuote = (quote: string, date: string): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, quote);
    localStorage.setItem(STORAGE_DATE_KEY, date);
  } catch {
    // Ignore storage errors
  }
};

const clearStoredQuote = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_DATE_KEY);
  } catch {
    // Ignore storage errors
  }
};

export const useDailyMotivationalQuote = () => {
  const today = getTodayDateString();
  const storedQuote = getStoredQuote();

  // Check if stored quote is from today
  const isStoredQuoteValid = storedQuote?.date === today;

  // Initialize quote from storage if valid, otherwise null
  const [quote, setQuote] = useState<string | null>(() => {
    if (isStoredQuoteValid && storedQuote) {
      return storedQuote.quote;
    }
    return null;
  });

  // Fetch new quote only if we don't have a valid stored quote
  const { data, isLoading, isFetching } = useMotivationalQuote({
    enabled: !isStoredQuoteValid,
  });

  // Save new quote when received from API
  useEffect(() => {
    if (data?.data?.quote && !isStoredQuoteValid) {
      const newQuote = data.data.quote;
      const currentDate = getTodayDateString();
      setQuote(newQuote);
      setStoredQuote(newQuote, currentDate);
    }
  }, [data?.data?.quote, isStoredQuoteValid]);

  // Check periodically if date changed (for users who keep page open past midnight)
  // Note: This is a simple implementation. For production, consider using a more sophisticated
  // date change detection mechanism or let the user refresh the page to get a new quote.
  useEffect(() => {
    const checkDateChange = () => {
      const currentDate = getTodayDateString();
      const currentStoredQuote = getStoredQuote();

      // If date changed and we have a stored quote from a different day, clear it
      if (currentStoredQuote && currentStoredQuote.date !== currentDate) {
        clearStoredQuote();
        setQuote(null);
      }
    };

    // Check every 5 minutes if date changed
    const interval = setInterval(checkDateChange, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []); // Only set up interval once

  const finalQuote = quote;
  const isCurrentlyLoading =
    !finalQuote && !isStoredQuoteValid && (isLoading || isFetching);

  return {
    quote: finalQuote,
    isLoading: isCurrentlyLoading,
  };
};

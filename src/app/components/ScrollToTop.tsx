import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * 
 * Automatically resets scroll position to the top on every navigation.
 * Ensures each page loads with a fresh vertical context.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset scroll position to top on route change
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior, // Instant reset, no smooth scroll
    });
  }, [pathname]); // Trigger on pathname change

  return null; // This component renders nothing
}

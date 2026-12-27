import { useEffect, useRef } from 'react';

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

/**
 * Keyboard and focus handling for modal windows (accessibility, IS 5568 / WCAG 2.0 AA):
 * - moves focus into the window when it opens
 * - keeps Tab / Shift+Tab inside the window while it is open
 * - closes the window on Escape
 * - returns focus to the element that opened it when it closes
 * - stops the page behind it from scrolling
 *
 * Returns a ref to put on the window's container element.
 */
export default function useDialog(isOpen, onClose) {
  const containerRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const getFocusable = () => {
      const node = containerRef.current;
      if (!node) return [];
      // Skip hidden elements (display:none or inside a hidden parent)
      return Array.from(node.querySelectorAll(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0 || el === document.activeElement
      );
    };

    // Move focus into the window: the element marked data-autofocus, else the window itself
    const focusTimer = window.setTimeout(() => {
      const node = containerRef.current;
      if (!node) return;
      const preferred = node.querySelector('[data-autofocus]');
      if (preferred) {
        preferred.focus();
      } else {
        node.focus();
      }
    }, 0);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;

      const node = containerRef.current;
      if (!node) return;
      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        node.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === node || !node.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !node.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function' && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      } else {
        // The opener is gone (e.g. the floating cart button hides while the cart is open)
        document.querySelector('[data-dialog-fallback-focus]')?.focus();
      }
    };
  }, [isOpen]);

  return containerRef;
}

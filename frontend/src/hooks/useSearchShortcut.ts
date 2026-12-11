import { useEffect, useRef } from "react";

/**
 * Le raccourci / atteint la recherche de l'écran sans voler la frappe dans un
 * autre champ. Échap quitte la recherche ; les dialogues gardent leur comportement.
 */
export function useSearchShortcut<T extends HTMLInputElement>() {
  const inputRef = useRef<T>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const input = inputRef.current;
      if (!input || event.defaultPrevented) return;

      if (event.key === "Escape" && document.activeElement === input) {
        input.blur();
        return;
      }
      if (event.key !== "/" || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }
      if (input.disabled || input.closest("[hidden]")) return;

      event.preventDefault();
      input.focus();
      input.select();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return inputRef;
}

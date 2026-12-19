import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "alfa_footer_cs_rotation";

export default function useRotatingContacts(contacts = []) {
  const [rotationIndex, setRotationIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const initialized = useRef(false);

  useEffect(() => {
    // Dijadwalkan setelah paint agar tidak memicu render berantai.
    const frame = requestAnimationFrame(() => {
      if (initialized.current) return;

      initialized.current = true;

      const total = contacts.length;

      if (total === 0) {
        setIsReady(true);
        return;
      }

      try {
        const saved = localStorage.getItem(STORAGE_KEY);

        const previousIndex = saved === null ? -1 : Number(saved);

        const nextIndex =
          Number.isInteger(previousIndex) && previousIndex >= 0
            ? (previousIndex + 1) % total
            : 0;

        setRotationIndex(nextIndex);

        localStorage.setItem(STORAGE_KEY, String(nextIndex));
      } catch {
        setRotationIndex(0);
      }

      setIsReady(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [contacts.length]);

  const rotatedContacts = [
    ...contacts.slice(rotationIndex),
    ...contacts.slice(0, rotationIndex),
  ];

  return {
    rotatedContacts,
    isReady,
  };
}

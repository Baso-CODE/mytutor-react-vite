import { useSyncExternalStore } from "react";
import { ctaBottomListDummy } from "../data/ctaBottomListDummy";

const STORAGE_KEY = "mytutor_active_cs_index";

const contacts = ctaBottomListDummy.filter(
  (cs) => cs.adminName && cs.phoneNumber,
);

const listeners = new Set();

const readPreviousIndex = () => {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved === null) return -1;

    const parsed = Number(saved);

    return Number.isInteger(parsed) ? parsed : -1;
  } catch {
    return -1;
  }
};

const saveIndex = (index) => {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(index));
  } catch {
    // Tetap bekerja jika storage tidak tersedia
  }
};

// Dipanggil satu kali ketika modul pertama kali dimuat.
// Saat browser reload, CS otomatis berganti.
let activeIndex =
  contacts.length > 0 ? (readPreviousIndex() + 1) % contacts.length : -1;

if (activeIndex >= 0) {
  saveIndex(activeIndex);
}

const subscribe = (listener) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => activeIndex;

const notify = () => {
  listeners.forEach((listener) => listener());
};

export const getActiveContact = () => {
  if (activeIndex < 0) return null;

  return contacts[activeIndex] ?? null;
};

export const rotateContact = () => {
  if (contacts.length === 0) return null;

  activeIndex = (activeIndex + 1) % contacts.length;

  saveIndex(activeIndex);
  notify();

  return getActiveContact();
};

// Membuat URL WhatsApp memakai domain My Tutor,
// bukan link lama gurulesprivat.id.
export const buildContactUrl = (contact) => {
  if (!contact) return "";

  const phone = contact.phoneNumber.replace(/\D/g, "");

  const normalizedPhone = phone.startsWith("0") ? `62${phone.slice(1)}` : phone;

  const pageUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname}`
      : "https://mytutor.alfaprivat.com/";

  const message =
    `Halo ${contact.adminName}, saya mengunjungi ` +
    `${pageUrl} dan ingin konsultasi program belajar ` +
    `di ALFA Privat.`;

  return (
    `https://api.whatsapp.com/send?phone=${normalizedPhone}` +
    `&text=${encodeURIComponent(message)}`
  );
};

// Hook digunakan bersama seluruh komponen React.
export const useRotatingContact = () => {
  useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const contact = getActiveContact();

  return {
    contact,
    finalUrl: buildContactUrl(contact),
    rotateContact,
  };
};

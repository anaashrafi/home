// Tiny app-wide toast bus: call toast("Saved") from anywhere; <Toaster /> renders it.
const EVENT = "app:toast";

export const toast = (message, { icon = "fas fa-check-circle", tone = "success" } = {}) => {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { message, icon, tone, id: Date.now() } }));
};

export const onToast = (handler) => {
  const listener = (e) => handler(e.detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
};

/** Copy text and confirm with a toast; falls back to `fallbackHref` (e.g. mailto:) if the clipboard is blocked. */
export const copyWithToast = async (text, { message = "Copied to clipboard", fallbackHref } = {}) => {
  try {
    await navigator.clipboard.writeText(text);
    toast(message, { icon: "fas fa-check" });
    return true;
  } catch {
    if (fallbackHref) window.location.href = fallbackHref;
    return false;
  }
};

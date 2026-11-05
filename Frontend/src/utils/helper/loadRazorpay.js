const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

let loadingPromise = null;

/**
 * Loads Razorpay Checkout once and resolves `true` when `window.Razorpay` is ready.
 * Resolves `false` if the script could not be loaded (offline, blocked, and so on).
 */
export function loadRazorpay() {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (loadingPromise) return loadingPromise;

  loadingPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      script.remove();
      loadingPromise = null; // allow a retry on the next click
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return loadingPromise;
}
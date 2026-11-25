const RAZORPAY_SCRIPT_SRC =
  "https://checkout.razorpay.com/v1/checkout.js";

let loadingPromise = null;

/**
 * Loads Razorpay Checkout SDK.
 *
 * Returns:
 *   true  -> Razorpay is available
 *   false -> SDK could not be loaded
 *
 * The failed promise is cleared so the user can retry.
 */
export const loadRazorpay = () => {
  if (typeof window === "undefined") {
    return Promise.resolve(false);
  }

  if (window.Razorpay) {
    return Promise.resolve(true);
  }

  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = new Promise((resolve) => {
    const existingScript = document.querySelector(
      `script[src="${RAZORPAY_SCRIPT_SRC}"]`
    );

    if (existingScript) {
      existingScript.addEventListener("load", () => {
        resolve(Boolean(window.Razorpay));
      });

      existingScript.addEventListener("error", () => {
        loadingPromise = null;
        existingScript.remove();
        resolve(false);
      });

      return;
    }

    const script = document.createElement("script");

    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;

    script.onload = () => {
      resolve(Boolean(window.Razorpay));
    };

    script.onerror = () => {
      loadingPromise = null;
      script.remove();
      resolve(false);
    };

    document.body.appendChild(script);
  });

  return loadingPromise;
};

/**
 * Closes Razorpay checkout instance and cleanly purges lingering containers,
 * ensuring failure screens (e.g. international card restriction) are immediately
 * replaced by the approval confirmation dialog.
 */
export const dismissRazorpayCheckout = (checkoutInstance) => {
  try {
    if (checkoutInstance && typeof checkoutInstance.close === "function") {
      checkoutInstance.close();
    }
  } catch (err) {
    console.warn("Failed to close Razorpay checkout instance:", err);
  }

  try {
    const containers = document.querySelectorAll(
      ".razorpay-container, [id^='razorpay'], iframe[src*='razorpay']"
    );
    containers.forEach((el) => el.remove());
    document.body.style.overflow = "";
  } catch (err) {
    console.warn("Failed to remove Razorpay containers:", err);
  }
};

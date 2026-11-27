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

/** Close the checkout through Razorpay's SDK and let it manage its iframe. */
export const dismissRazorpayCheckout = (checkoutInstance) => {
  try {
    if (checkoutInstance && typeof checkoutInstance.close === "function") {
      checkoutInstance.close();
    }
  } catch (err) {
    console.warn("Failed to close Razorpay checkout instance:", err);
  }
};

/**
 * Returns true ONLY when the backend could not reach Razorpay at all and
 * returned a simulated order (order_sim_*), or when there is literally no
 * key configured.
 *
 * rzp_test_* keys are REAL Razorpay test-mode keys — they open the full
 * credential entry screen (Cards / Netbanking / UPI).  Do NOT bypass them.
 * payment.failed fires immediately in test mode; that is what triggers the
 * PaymentApprovalModal, not the bypass path.
 */
export const shouldUseApprovalBypass = (order = {}, keyId = "") => {
  const orderId = String(order?.id || "");
  const resolvedKey = String(keyId || "");
  // Bypass only when no Razorpay key is configured at all, or the backend
  // fell back to a simulated order because it couldn't reach Razorpay.
  return !resolvedKey || orderId.startsWith("order_sim_");
};

import env from "../config/env.config.js";
import ApiError from "../utils/apiError.util.js";

const normalizeWhatsAppNumber = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits) return null;

  // Candidate profiles may contain an Indian 10-digit number without country code.
  return digits.length === 10 ? `91${digits}` : digits;
};

const ensureWhatsAppConfigured = () => {
  if (!env.IS_WHATSAPP_CONFIGURED) {
    throw new ApiError(503, "WhatsApp reminders are not configured. Set the Meta WhatsApp Cloud API credentials first.");
  }
};

export const sendWhatsAppTemplate = async ({ to, templateName, parameters = [] }) => {
  ensureWhatsAppConfigured();

  const recipient = normalizeWhatsAppNumber(to);
  if (!recipient) throw new ApiError(400, "Candidate WhatsApp number is required to send a reminder.");

  const response = await fetch(
    `https://graph.facebook.com/${env.WHATSAPP_API_VERSION}/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: recipient,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en_US" },
          components: parameters.length
            ? [{ type: "body", parameters: parameters.map((text) => ({ type: "text", text: String(text) })) }]
            : undefined,
        },
      }),
    }
  );

  const payload = await response.json();
  if (!response.ok) {
    throw new ApiError(502, `WhatsApp reminder could not be sent: ${payload?.error?.message || "Meta WhatsApp API request failed."}`);
  }

  return payload;
};

export default { sendWhatsAppTemplate };

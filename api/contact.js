import process from "node:process";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({
      error: "Method not allowed.",
    });
  }

  const { name, email, message, website } = req.body || {};

  // Basic honeypot spam protection
  if (website) {
    return res.status(400).json({
      error: "Invalid submission.",
    });
  }

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({
      error: "Invalid form data.",
    });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanMessage = message.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !cleanName ||
    cleanName.length > 100 ||
    !emailPattern.test(cleanEmail) ||
    cleanEmail.length > 254 ||
    !cleanMessage ||
    cleanMessage.length > 3000
  ) {
    return res.status(400).json({
      error: "Please provide valid contact details.",
    });
  }

  const {
    BREVO_API_KEY,
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
    CONTACT_FROM_NAME,
  } = process.env;

  if (
    !BREVO_API_KEY ||
    !CONTACT_FROM_EMAIL ||
    !CONTACT_TO_EMAIL
  ) {
    return res.status(500).json({
      error: "Email service is not configured.",
    });
  }

  try {
    const response = await fetch(
      "https://api.brevo.com/v3/smtp/email",
      {
        method: "POST",
        headers: {
          "api-key": BREVO_API_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          sender: {
            name: CONTACT_FROM_NAME || "Portfolio",
            email: CONTACT_FROM_EMAIL,
          },
          to: [
            {
              email: CONTACT_TO_EMAIL,
            },
          ],
          replyTo: {
            email: cleanEmail,
            name: cleanName,
          },
          subject: "New portfolio inquiry",
          textContent: [
            "New message from your portfolio",
            "",
            `Name: ${cleanName}`,
            `Email: ${cleanEmail}`,
            "",
            "Message:",
            cleanMessage,
          ].join("\n"),
        }),
      }
    );

    if (!response.ok) {
      console.error("Brevo request failed:", response.status);

      return res.status(502).json({
        error: "Unable to send message. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
    });
  } catch {
    return res.status(500).json({
      error: "Something went wrong. Please try again.",
    });
  }
}

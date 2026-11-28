import FloatingSakura from "../components/FloatingSakura";
import { useState } from "react";
import { ArrowUp } from "lucide-react";
import Stepper, { Step } from "../components/Stepper";
import "./CatchUp.css";

export default function CatchUp() {
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [website, setWebsite] = useState("");

  function advance(event, next) {
    event.preventDefault();
    setStatus("");
    setStep(next);
  }

  async function submitMessage(event) {
    event.preventDefault();

    if (sending || sent) return;

    if (!message.trim() || !name.trim() || !email.trim()) {
      setStatus("Please complete all three steps.");
      return;
    }

    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          website,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!data) {
        throw new Error("Email service unavailable. Please try again.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to send message.");
      }

      setSent(true);
      setStatus("Message sent. Thank you for reaching out!");
      setStep(4);
      setMessage("");
      setName("");
      setEmail("");
    } catch (error) {
      setStatus(error.message || "Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="catchup-page">
      <FloatingSakura />
      <div className="catchup-content">
        <h1>Let's catch up.</h1>

        <p className="catchup-subtitle">
          Opportunities, collaborations, or just a conversation.
        </p>

        <div className="catchup-honeypot" aria-hidden="true">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <Stepper
          step={step}
          onStepChange={(next) => {
            if (!sending && !sent && next < step) {
              setStep(next);
              setStatus("");
            }
          }}
          showFooter={false}
          disableStepIndicators={sending || sent}
          completedContent={
            <div className="catchup-success">
              <span>Thank you for reaching out.</span>
            </div>
          }
          orientation="horizontal"
          transition="slide"
          indicator="numbers"
          linear
          theme="dark"
          width={540}
          radius={24}
          className="catchup-stepper"
          style={{
            "--stepper-frame": "rgba(18,18,18,0.85)",
            "--stepper-tile":
              "linear-gradient(180deg,#414141,#292929)",
            "--stepper-solid": "#ffffff",
            "--stepper-solid-ink": "#101010",
            "--stepper-ink": "#ffffff",
          }}
        >
          <Step title="Message">
            <form
              className="catchup-composer"
              onSubmit={(e) => advance(e, 2)}
            >
              <textarea
                aria-label="Your message"
                placeholder="What's on your mind?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={1}
                maxLength={3000}
                required
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (message.trim()) setStep(2);
                  }
                }}
              />

              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Continue to name"
              >
                <ArrowUp size={19} />
              </button>
            </form>
          </Step>

          <Step title="Name">
            <form
              className="catchup-composer"
              onSubmit={(e) => advance(e, 3)}
            >
              <input
                type="text"
                aria-label="Your name"
                placeholder="What's your name?"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                required
              />

              <button
                type="submit"
                disabled={!name.trim()}
                aria-label="Continue to email"
              >
                <ArrowUp size={19} />
              </button>
            </form>
          </Step>

          <Step title="Email">
            <form
              className="catchup-composer"
              onSubmit={submitMessage}
            >
              <input
                type="email"
                aria-label="Your email address"
                placeholder="Your email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={254}
                required
              />

              <button
                type="submit"
                className="catchup-send"
                disabled={!email.trim() || sending || sent}
              >
                {sending ? "Sending..." : "Send"} <ArrowUp size={17} />
              </button>
            </form>
          </Step>
        </Stepper>

        {status && (
          <p className="catchup-status" role="status">
            {status}
          </p>
        )}

        <a
          className="catchup-email"
          href="mailto:kavija@arqeno.work"
        >
          kavija@arqeno.work
        </a>
      </div>
    </section>
  );
}

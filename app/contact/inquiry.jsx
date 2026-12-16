"use client";
import { useRef, useState } from "react";
import { event } from "../nav";
export default function Inquiry({ preview, buyer = false }) {
  const [method, setMethod] = useState("Email"),
    [status, set] = useState(""),
    started = useRef(false),
    id = useRef(""),
    busy = useRef(false),
    notice = useRef();
  async function submit(e) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    set("Sending");
    try {
      let data = Object.fromEntries(new FormData(e.currentTarget));
      data.kind = buyer ? "buyer" : "strategy";
      data.id = id.current ||= crypto.randomUUID();
      try {
        data.source = sessionStorage.getItem("wls") || "direct";
      } catch {}
      let res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      });
      let out = await res.json();
      if (
        !res.ok ||
        out.id !== data.id ||
        out.status !== (preview ? "preview" : "received")
      )
        throw Error();
      set("Done");
      if (!preview) event("Confirmed inquiry");
    } catch {
      set("Error");
    } finally {
      busy.current = false;
      setTimeout(() => notice.current?.focus(), 50);
    }
  }
  return (
    <main className="wrap pair contact">
      <div>
        <span className="tag">Whitetail Land Solutions</span>
        <h1>{buyer ? "Property availability" : "Discuss My Property"}</h1>
        <p>
          {buyer
            ? "Let us know which property interests you. We’ll check current details."
            : "Tell us about your ground and one decision you’re wrestling with. We’ll review your inquiry and, if it’s a fit, arrange a conversation about your goals, scope and cost."}
        </p>
        <p>Leave out exact addresses, coordinates and private map links.</p>
        {preview && (
          <p className="test">
            <strong>Preview only.</strong> Use sample details. Nothing is saved
            or sent to WLS.
          </p>
        )}
      </div>
      {status === "Done" ? (
        <div role="status" ref={notice} tabIndex="-1">
          <h2>{preview ? "Preview complete" : "Inquiry received"}</h2>
          <p>
            {preview
              ? "Your sample passed validation. No inquiry was delivered."
              : "Thank you. We’ll review your message and follow up by " +
                method.toLowerCase() +
                "."}
          </p>
          <a href="/">Back to home</a>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onChange={() => {
            id.current = "";
            if (!started.current) {
              started.current = true;
              event("Inquiry started");
            }
          }}
        >
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              minLength="2"
              maxLength="90"
            />
          </label>
          <label>
            Preferred contact
            <select
              name="method"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              <option>Email</option>
              <option>Phone</option>
            </select>
          </label>
          <label>
            {method === "Email" ? "Email address" : "Phone number"}
            <input
              key={method}
              type={method === "Email" ? "email" : "tel"}
              name="contact"
              autoComplete={method === "Email" ? "email" : "tel"}
              pattern={
                method === "Email" ? undefined : "[+0-9 ()\\.\\-]{10,25}"
              }
              required
              maxLength="160"
            />
          </label>
          {!buyer && (
            <>
              <label>
                County and state
                <input
                  required
                  name="location"
                  placeholder="Armstrong County, PA"
                  minLength="3"
                  maxLength="100"
                />
              </label>
              <label>
                Approximate acres
                <input
                  required
                  type="number"
                  name="acres"
                  step="any"
                  min="0.01"
                  max="10000000"
                />
              </label>
            </>
          )}
          <label>
            {buyer
              ? "Property and question"
              : "What’s your biggest property challenge?"}
            <textarea
              required
              minLength="5"
              maxLength="1400"
              rows="4"
              name="message"
            />
          </label>
          <label className="trap" aria-hidden="true">
            Leave blank
            <input name="website" tabIndex="-1" autoComplete="off" />
          </label>
          <small>
            By submitting, you agree to be contacted about this inquiry.{" "}
            <a href="/privacy">Privacy policy</a>
          </small>
          {status === "Error" && (
            <p tabIndex="-1" role="alert" ref={notice}>
              We couldn’t confirm receipt. Check your details and retry, or
              email{" "}
              <a href="mailto:david@whitetaillandsolutions.com">
                david@whitetaillandsolutions.com
              </a>
              .
            </p>
          )}
          <button className="btn" disabled={status === "Sending"}>
            {status === "Sending"
              ? "Checking…"
              : preview
                ? "Test Inquiry"
                : "Send Inquiry"}
          </button>
        </form>
      )}
    </main>
  );
}

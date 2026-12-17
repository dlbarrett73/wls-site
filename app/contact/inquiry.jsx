"use client";
import { useLayoutEffect, useRef, useState } from "react";
import { event } from "../nav";
export default function Inquiry({ preview, buyer = false, qualification = false }) {
  const [method, setMethod] = useState("Email"),
    [status, set] = useState(""),
    started = useRef(false),
    attempt = useRef(null),
    receipt = useRef(null),
    busy = useRef(false),
    form = useRef(),
    notice = useRef(),
    focusNew = useRef(false);
  const locked = ["Sending", "Unconfirmed", "Pending", "RateLimited"].includes(status);

  useLayoutEffect(() => {
    if (status === "" && focusNew.current) {
      focusNew.current = false;
      form.current?.elements.namedItem("name")?.focus();
    } else if (["Done", "Invalid", "Unconfirmed", "Pending", "Review", "RateLimited"].includes(status)) {
      notice.current?.focus();
    }
  }, [status]);

  function startNew() {
    attempt.current = null;
    receipt.current = null;
    form.current?.reset();
    setMethod("Email");
    started.current = false;
    focusNew.current = true;
    set("");
  }

  async function submit(e) {
    e.preventDefault();
    if (busy.current) return;
    busy.current = true;
    set("Sending");
    try {
      if (!attempt.current) {
        const data = Object.fromEntries(new FormData(e.currentTarget));
        data.kind = buyer ? "buyer" : "strategy";
        data.id = crypto.randomUUID();
        if (!buyer) data.acres = String(Number(data.acres));
        try {
          data.source = sessionStorage.getItem("wls") || "direct";
        } catch {
          data.source = "direct";
        }
        attempt.current = Object.freeze(data);
      }
      const data = attempt.current;
      const checking = receipt.current !== null;
      const res = await fetch(checking ? "/api/inquiry/receipt" : "/api/inquiry", {
        ...(checking
          ? { method: "GET", headers: { Authorization: "Bearer " + receipt.current } }
          : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }),
        signal: AbortSignal.timeout(20000),
      });
      if (res.status === 429) {
        set("RateLimited");
        return;
      }
      if (checking && res.status === 401) {
        receipt.current = null;
        set("Unconfirmed");
        return;
      }
      const out = await res.json();
      if (!checking && (res.status === 400 || res.status === 413) && out.status === "invalid") {
        attempt.current = null;
        set("Invalid");
      } else if (res.ok && out.id === data.id && out.status === "pending") {
        if (typeof out.receipt === "string") receipt.current = out.receipt;
        set(receipt.current ? "Pending" : "Unconfirmed");
      } else if (res.ok && out.id === data.id && out.status === "review") {
        set("Review");
      } else if (res.ok && out.id === data.id && out.status === (preview ? "preview" : "received")) {
        set("Done");
        if (!preview && !qualification) event("Confirmed inquiry");
      } else {
        set("Unconfirmed");
      }
    } catch {
      set(attempt.current ? "Unconfirmed" : "Invalid");
    } finally {
      busy.current = false;
    }
  }
  return (
    <main className="wrap pair contact">
      <div>
        <span className="tag">Whitetail Land Solutions</span>
        <h1>{buyer ? "Property inquiry" : "Discuss My Property"}</h1>
        <p>
          {buyer
            ? "Tell us what you’re looking for or ask about a property. We’ll follow up on your inquiry."
            : "Tell us about your ground and one decision you’re wrestling with. We’ll review your inquiry and, if it’s a fit, arrange a conversation about your goals, scope and cost."}
        </p>
        <p>Leave out exact addresses, coordinates and private map links.</p>
        {qualification && <p className="test"><strong>Private release candidate.</strong> Use synthetic credentials only.</p>}
        {preview && (
          <p className="test">
            <strong>Preview only.</strong> Use sample details. Nothing is saved
            or sent to WLS.
          </p>
        )}
      </div>
      {["Done", "Review"].includes(status) ? (
        <div role="status" ref={notice} tabIndex="-1">
          <h2>{status === "Review" ? "Inquiry saved for review" : preview ? "Preview complete" : "Inquiry received"}</h2>
          <p>
            {status === "Review"
              ? "Your inquiry was saved. Our team will review it."
              : preview
              ? "Your sample passed validation. No inquiry was delivered."
              : "Thank you. We’ll review your message and follow up by " +
                method.toLowerCase() +
                "."}
          </p>
          <a href="/">Back to home</a>
        </div>
      ) : (
        <form
          ref={form}
          onSubmit={submit}
          onChange={() => {
            if (!started.current) {
              started.current = true;
              event("Inquiry started");
            }
          }}
        >
          <fieldset disabled={locked} aria-label="Inquiry details">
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
                  method === "Email" ? undefined : "[+0-9 \\(\\).\\-]{10,25}"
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
          </fieldset>
          <small>
            By submitting, you agree to be contacted about this inquiry.{" "}
            <a href="/privacy">Privacy policy</a>
          </small>
          {status === "Invalid" && (
            <p tabIndex="-1" role="alert" ref={notice}>
              Check your inquiry details and send it again.
            </p>
          )}
          {status === "Pending" && (
            <p tabIndex="-1" role="status" ref={notice}>
              Your inquiry is saved for delivery. You may close this page or check its status here.
              {" "}Reference {attempt.current?.id}.
            </p>
          )}
          {status === "RateLimited" && (
            <p tabIndex="-1" role="alert" ref={notice}>
              There have been too many requests. Wait about a minute and try again.
              {" "}Your current inquiry reference is {attempt.current?.id}.
            </p>
          )}
          {status === "Unconfirmed" && (
            <div tabIndex="-1" role="alert" ref={notice}>
              <p>
                We couldn’t confirm receipt. Retry using the same reference number.
                The earlier attempt may already have reached us.
              </p>
              <p>
                If you need to change your details, you can start a new inquiry.
                It will have a separate reference number.
              </p>
              <button className="textBtn" type="button" onClick={startNew}>
                Start a new inquiry
              </button>
              <p>
                For help, email{" "}
                <a href="mailto:david@whitetaillandsolutions.com">
                  david@whitetaillandsolutions.com
                </a>
                .
              </p>
            </div>
          )}
          <button className="btn" disabled={status === "Sending"}>
            {status === "Sending"
              ? "Checking…"
              : receipt.current
                ? "Check receipt"
                : ["Unconfirmed", "RateLimited"].includes(status)
                  ? "Retry same inquiry"
                  : preview
                    ? "Test Inquiry"
                    : "Send Inquiry"}
          </button>
        </form>
      )}
    </main>
  );
}

"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { CheckCircle2, FileUp, Loader2 } from "lucide-react";
import { SectionHeading } from "./inner/primitives";

const MAX_ATTACHMENT_SIZE = 4 * 1024 * 1024;
const profiles = [
  ["Manufacturer", "OEM / Manufacturer"],
  ["Distributor", "Distributor"],
  ["Wholesaler", "Wholesaler"],
  ["End User", "End user"],
  ["Engineering Company", "Engineering company"],
  ["Other", "Other"],
];

export function RfqForm({ products, initialProduct }: {
  products: { slug: string; name: string }[];
  initialProduct?: string;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setFeedback("");
    try {
      const drawing = formData.get("drawing");
      if (drawing instanceof File && drawing.size > MAX_ATTACHMENT_SIZE) {
        setStatus("error");
        setFeedback("Please choose a drawing no larger than 4 MB, or email a larger file to ada@hcjpistonrod.com.");
        return;
      }
      const visitorId = window.localStorage.getItem("hcj_visitor_id");
      if (visitorId) formData.set("analyticsVisitorId", visitorId.slice(0, 200));
      const response = await fetch("/api/rfq", { method: "POST", body: formData });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        setStatus("error");
        setFeedback(result?.error ?? "Inquiry could not be submitted. Please email ada@hcjpistonrod.com directly.");
        return;
      }
      form.reset();
      setStatus("sent");
      setFeedback(result.emailDelivered === false
        ? `Your inquiry has been received. Reference ${result.reference}. For urgent requests, please contact us by WhatsApp or email.`
        : `Your inquiry has been received and emailed to our sales team. Reference ${result.reference}.`);
    } catch {
      setStatus("error");
      setFeedback("The inquiry service is temporarily unavailable. Please email ada@hcjpistonrod.com directly.");
    }
  }

  return (
    <form action="/api/rfq" method="post" encType="multipart/form-data" onSubmit={submit} aria-label="Request a quote" aria-busy={status === "sending"} className="inquiry">
      <SectionHeading title="Request a quote" description={initialProduct ? `Product selected from the catalog: ${initialProduct}` : "Fields marked * are required."} />
      <label hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <fieldset><legend>01 / Project details</legend><div className="form-fields">
        <label>Product
          <select name="product" defaultValue={initialProduct ?? ""}>
            <option value="">Select a product</option>
            {products.map(({ slug, name }) => <option key={slug} value={name}>{name}</option>)}
          </select>
        </label>
        <label>Quantity / annual volume<input name="volume" placeholder="e.g. 100 pieces" /></label>
        <label className="wide">Technical requirements *
          <textarea required name="message" rows={4} placeholder="Material, dimensions, tolerances, surface condition, end details and application" />
        </label>
        <label className="wide">Drawing or specification
          <input type="file" name="drawing" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.dwg,.dxf" aria-describedby="drawing-help" />
          <span id="drawing-help" className="form-hint">PDF, Word, JPG, PNG, DWG or DXF · Maximum 4 MB</span>
        </label>
      </div></fieldset>
      <fieldset><legend>02 / Contact details</legend><div className="form-fields">
        <label>Name *<input required name="name" autoComplete="name" /></label>
        <label>Business email *<input required name="email" type="email" autoComplete="email" /></label>
        <label>Company<input name="company" autoComplete="organization" /></label>
        <label>WhatsApp / phone<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Country / region<input name="country" autoComplete="country-name" /></label>
        <label>Buyer profile
          <select name="profile" defaultValue="">
            <option value="">Select buyer profile</option>
            {profiles.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div></fieldset>
      <label className="form-consent">
        <input required type="checkbox" name="privacy" />
        <span>I agree to the <Link href="/privacy-policy">Privacy Policy</Link> and the use of these details to respond to my inquiry. *</span>
      </label>
      <button className="btn primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? <Loader2 className="ico motion-safe:animate-spin" aria-hidden="true" /> : status === "sent" ? <CheckCircle2 className="ico" aria-hidden="true" /> : <FileUp className="ico" aria-hidden="true" />}
        {status === "sending" ? "Sending…" : "Send Inquiry"}
      </button>
      <p className="form-feedback" role="status" aria-live="polite" data-error={status === "error" || undefined} data-success={status === "sent" || undefined}>{feedback}</p>
    </form>
  );
}

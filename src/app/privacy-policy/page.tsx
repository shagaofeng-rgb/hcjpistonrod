import type { Metadata } from "next";
import { InnerFrame } from "@/components/inner/inner-frame";
import { Contents, PlainHero } from "@/components/inner/primitives";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for XIJIU Intelligent Equipment inquiry and website communication.",
  alternates: { canonical: "/privacy-policy" },
};


const policy = [
  ["Information We Collect", "We may collect name, email, phone, company, country, product interest, drawings, and message content submitted through inquiry forms."],
  ["How We Use Information", "Information is used to respond to inquiries, review technical requirements, prepare quotations, and coordinate order-related communication."],
  ["Drawing Confidentiality", "Customer drawings and technical files are treated as project communication materials and are not published on the website."],
  ["Storage and Retention", "Inquiry records are stored in our secured website system and business email for follow-up, quotation history, and order support. We retain them only while they remain relevant to these business purposes or legal record requirements."],
  ["Sharing and Security", "We do not sell inquiry information. Access is limited to authorized sales, technical, and website administration personnel and the service providers needed to operate email, hosting, and database infrastructure."],
  ["Your Choices", "You may ask us to correct or delete inquiry information that is no longer required by contacting the email address below."],
] as const;

export default function PrivacyPolicyPage() {
  const links = [...policy.map(([title], index) => [`privacy-${index + 1}`, title] as const), ["privacy-contact", "Contact"] as const];

  return (
    <InnerFrame>
      <PlainHero title="Privacy Policy" kicker="Website information" description="How XIJIU uses inquiry information for communication, quotation, technical review and order-related support." />
      <section className="section tight"><div className="wrap article-layout">
        <article className="article-content">
          {policy.map(([title, body], index) => <section className="doc-section" id={`privacy-${index + 1}`} key={title}><h2>{title}</h2><p>{body}</p></section>)}
          <section className="doc-section" id="privacy-contact"><h2>Contact</h2><p>For privacy-related questions, contact <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
        </article>
        <aside><Contents links={links} /></aside>
      </div></section>
    </InnerFrame>
  );
}

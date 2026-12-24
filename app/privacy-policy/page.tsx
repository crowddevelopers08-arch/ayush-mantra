import type { Metadata } from "next";
import { BRANCHES, CONTACT, phoneLink } from "../../components/copy";
import { PageShell } from "../../components/page-shell";

export const metadata: Metadata = {
  title: "Privacy policy – Ayush Mantra",
  description: "How Ayush Mantra collects, uses and protects the information you share with us.",
};



export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <main className="legal">
        <article className="legal-in">
          <p className="eyebrow">Ayush Mantra</p>
          <h1>Privacy policy</h1>
          {/* <p className="updated">Last updated: {UPDATED}</p> */}

          <p>
            Ayush Mantra (Ayurvedic Clinic and Wellness Centre) respects your privacy. This policy explains what information we collect when you
            use this website or contact us, how we use it, and the choices you have.
          </p>

          <h2>Information we collect</h2>
          <p>When you fill in our consultation form, we collect:</p>
          <ul>
            <li>your name;</li>
            <li>your mobile number;</li>
            <li>the concern you need help with (for example, joint pain or stroke rehabilitation); and</li>
            <li>whether you would like treatment at our hospital or at your home.</li>
          </ul>
          <p>
            If you call us, message us on WhatsApp or email us, we receive the details you choose to share in that conversation. Like most
            websites, our hosting provider may also record basic technical information, such as your IP address, browser type and the pages
            visited, to keep the website secure and working properly.
          </p>

          <h2>How we use your information</h2>
          <p>We use your number only to arrange your consultation. Specifically, we use the information you give us to:</p>
          <ul>
            <li>call or message you back about your consultation request;</li>
            <li>schedule your consultation and, if you choose, treatment at our hospital or at home; and</li>
            <li>answer the questions you ask us.</li>
          </ul>
          <p>We do not sell, rent or trade your personal information.</p>

          <h2>Health information</h2>
          <p>
            Anything you tell our doctors and therapists about your health during a consultation or treatment is kept confidential and used
            only to plan and provide your care.
          </p>

          <h2>Who we share it with</h2>
          <p>
            Your enquiry is handled by our care team. To manage enquiries, we use trusted service providers (such as spreadsheet and customer
            relationship tools) that store this information on our behalf and may not use it for their own purposes. We may also disclose
            information if we are required to by law.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry details only for as long as needed to arrange and follow up on your consultation, or as required by law. You can
            ask us to delete them at any time.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to access, correct or delete the personal information we hold about you, or tell us to stop contacting you. Contact
            us using the details below and we will respond as soon as we can.
          </p>

          <h2>Keeping your information safe</h2>
          <p>
            We take reasonable steps to protect your information from loss, misuse and unauthorised access. No method of sending or storing
            data online is completely secure, but we work to keep your details safe.
          </p>

          <h2>Changes to this policy</h2>
          <p>If we change this policy, we will update it on this page and revise the date at the top.</p>

          <h2>Contact us</h2>
          <div className="legal-contact">
            <p>
              Phone: <a href={phoneLink}>{CONTACT.phoneDisplay}</a>
              <br />
              Email: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
            {BRANCHES.map((b) => (
              <div key={b.name} className="legal-branch">
                <p>
                  <strong>{b.name}</strong>
                </p>
                <address>{b.address}</address>
              </div>
            ))}
          </div>
        </article>
      </main>
    </PageShell>
  );
}

import type { Metadata } from 'next';
import LegalPage from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy — Aurion Future',
  description: 'How Aurion Future handles personal data under the GDPR.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="We take the protection of your personal data seriously. This policy explains what data we process, why, and the rights you have under the General Data Protection Regulation (GDPR)."
      lastUpdated="December 2026"
    >
      <h2>1. Controller</h2>
      <p>
        The controller responsible for data processing on this website is:<br /><br />
        Dennis Klahn<br />
        Theresenstraße 36<br />
        28203 Bremen, Germany<br />
        Email: <a href="mailto:info@aurionfuture.com">info@aurionfuture.com</a>
      </p>

      <h2>2. Overview</h2>
      <p>
        When you visit this website, certain data is processed automatically for technical
        reasons, and further data only if you actively provide it (for example, by sending
        us an email). We process personal data exclusively in accordance with the GDPR and
        the German Federal Data Protection Act (BDSG).
      </p>

      <h2>3. Hosting</h2>
      <p>
        This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723,
        USA (&ldquo;Vercel&rdquo;). When you visit the website, Vercel processes the data
        required to deliver it &mdash; in particular IP addresses, request metadata and the
        server log files listed below &mdash; on its servers and content delivery network.
        Hosting is based on our legitimate interest in a secure, fast and efficient provision
        of our online offering by a professional provider (Art. 6 (1)(f) GDPR) and, where
        applicable, on Art. 6 (1)(b) GDPR. We have concluded a data processing agreement with
        Vercel in accordance with Art. 28 GDPR.
      </p>
      <p>
        Data may be transferred to the USA. Vercel Inc. is certified under the EU&ndash;US Data
        Privacy Framework, which the European Commission has recognised as providing an
        adequate level of protection (Art. 45 GDPR); in addition, Standard Contractual Clauses
        apply. Further information:{' '}
        <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">
          vercel.com/legal/privacy-notice
        </a>
        .
      </p>

      <h2>4. Server Log Files</h2>
      <p>
        The provider of these pages automatically collects and stores information in
        so-called server log files, which your browser transmits automatically. These are:
      </p>
      <ul>
        <li>Browser type and version</li>
        <li>Operating system used</li>
        <li>Referrer URL</li>
        <li>Hostname of the accessing computer</li>
        <li>Time of the server request</li>
        <li>IP address</li>
      </ul>
      <p>
        This data is not merged with other data sources. It is collected on the basis of
        Art. 6 (1)(f) GDPR. The website operator has a legitimate interest in the technically
        error-free presentation and optimisation of its website &mdash; for this, the server log
        files must be recorded.
      </p>

      <h2>5. Contact by Email</h2>
      <p>
        If you contact us by email, the information you provide (including your email address
        and the content of your message) will be stored by us for the purpose of processing
        your enquiry and in case of follow-up questions. This processing is based on Art. 6
        (1)(b) GDPR where your request relates to a contract, and otherwise on our legitimate
        interest in handling enquiries (Art. 6 (1)(f) GDPR) and/or your consent (Art. 6 (1)(a)
        GDPR) where requested. The data is deleted once it is no longer required and there are
        no statutory retention obligations to the contrary.
      </p>

      <h2>6. Affiliate Links</h2>
      <p>
        This website contains affiliate links to third-party providers. When you click such a
        link and complete an action (e.g. a purchase or sign-up) on the provider&rsquo;s site, the
        provider may set cookies or process your data to attribute the referral and pay us a
        commission. This processing takes place on the third party&rsquo;s infrastructure and under
        the third party&rsquo;s responsibility; please consult the respective provider&rsquo;s privacy
        policy. We do not receive your personal data from these providers &mdash; only aggregated,
        non-identifying statistics about referrals where applicable. See also our{' '}
        <a href="/affiliate-disclosure">Affiliate Disclosure</a>.
      </p>

      <h2>7. Cookies</h2>
      <p>
        Our website uses cookies only where necessary for basic functionality and, where
        applicable, with your consent. Essential cookies are required for the website to
        function and are set on the basis of Art. 6 (1)(f) GDPR. Any non-essential cookies
        (e.g. analytics) are only set after you have given consent via our cookie banner
        (Art. 6 (1)(a) GDPR). You can withdraw your consent at any time with effect for the
        future. You can also configure your browser to refuse cookies.
      </p>

      <h2 id="analytics">8. Web Analytics (Google Analytics 4)</h2>
      <p>
        With your consent, this website uses Google Analytics 4, a web analytics service
        provided by Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland
        (&ldquo;Google&rdquo;). Google Analytics uses cookies and similar technologies to
        analyse how visitors use the website (e.g. pages viewed, time on page, approximate
        location, device and browser information). IP addresses are truncated within the EU
        before any storage. The information generated may be transferred to and processed on
        servers of Google LLC in the USA; Google LLC is certified under the EU&ndash;US Data
        Privacy Framework, and Standard Contractual Clauses apply as an additional safeguard.
      </p>
      <p>
        Google Analytics is <strong>only loaded after you click &ldquo;Accept&rdquo;</strong>{' '}
        in our cookie banner. The legal basis is your consent (Art. 6 (1)(a) GDPR and
        &sect; 25 (1) TDDDG). You can withdraw your consent at any time with effect for the
        future via the &ldquo;Cookie settings&rdquo; link in the footer; analytics cookies
        are then deleted. Google Analytics data is retained for 14 months. Further
        information:{' '}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          policies.google.com/privacy
        </a>
        .
      </p>

      <h2 id="newsletter">9. Newsletter (Brevo)</h2>
      <p>
        If you subscribe to our newsletter, we process your email address to send it to you. We use
        the double opt-in procedure: after signing up you receive an email asking you to confirm
        your address, and you are only added to the mailing list after you click the confirmation
        link. To be able to prove your consent, we store the time of your signup and confirmation
        and the IP address used.
      </p>
      <p>
        We send the newsletter with Brevo, a service of Brevo GmbH, K&ouml;penicker Str. 126,
        10179 Berlin, Germany. Brevo processes the data on our behalf under a data processing
        agreement (Art. 28 GDPR) on servers in the EU. Brevo also records whether a newsletter was
        opened and which links were clicked, so that we can see which content is useful. This
        statistic is linked to your email address.
      </p>
      <p>
        The legal basis is your consent (Art. 6 (1)(a) GDPR). You can withdraw it at any time with
        effect for the future via the unsubscribe link in every newsletter or by email to{' '}
        <a href="mailto:info@aurionfuture.com">info@aurionfuture.com</a>. We then delete your
        address from the mailing list; we may keep it on a blocklist to make sure you are not
        contacted again. Further information:{' '}
        <a href="https://www.brevo.com/de/legal/privacypolicy/" target="_blank" rel="noopener noreferrer">
          brevo.com/de/legal/privacypolicy
        </a>
        .
      </p>

      <h2>10. Your Rights</h2>
      <p>You have the following rights regarding your personal data:</p>
      <ul>
        <li>Right of access (Art. 15 GDPR)</li>
        <li>Right to rectification (Art. 16 GDPR)</li>
        <li>Right to erasure (Art. 17 GDPR)</li>
        <li>Right to restriction of processing (Art. 18 GDPR)</li>
        <li>Right to data portability (Art. 20 GDPR)</li>
        <li>Right to object (Art. 21 GDPR)</li>
        <li>Right to withdraw consent at any time (Art. 7 (3) GDPR)</li>
      </ul>
      <p>
        To exercise any of these rights, contact us at{' '}
        <a href="mailto:info@aurionfuture.com">info@aurionfuture.com</a>. You also have the
        right to lodge a complaint with a supervisory authority, in particular in the Member
        State of your residence, place of work or place of the alleged infringement.
      </p>

      <h2>11. Data Security</h2>
      <p>
        This site uses SSL/TLS encryption for security reasons and to protect the transmission
        of confidential content. You can recognise an encrypted connection by the
        &ldquo;https://&rdquo; prefix in the address bar of your browser.
      </p>

      <h2>12. Changes to this Policy</h2>
      <p>
        We reserve the right to amend this privacy policy so that it always complies with
        current legal requirements or to reflect changes to our services. The current version
        always applies to your visit.
      </p>
    </LegalPage>
  );
}

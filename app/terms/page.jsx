import { SITE } from '../../lib/site'
import LegalLayout from '../../components/site/LegalLayout'

export const metadata = {
  title: 'Terms of Service | Bluepeek',
  description: 'The terms governing use of the Bluepeek website and our web design, hosting and AI services.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
}

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="29 December 2026">
      <p>These terms govern your use of the {SITE.name} website and the website design, hosting, maintenance and AI services we provide. By engaging {SITE.name} or using this site, you agree to them.</p>
      <h2 className="text-xl font-semibold pt-2">Our services</h2>
      <p>{SITE.name} designs, builds and maintains websites and related digital and AI systems for businesses. The specific scope, deliverables, fees and timeline for any project are set out in the proposal or invoice we agree with you before work begins.</p>
      <h2 className="text-xl font-semibold pt-2">Fees and payment</h2>
      <p>For new business subscriptions agreed from 29 December 2026, Starter costs A$199, Growth A$499 and Scale A$799 per month. There is no setup fee. The first month is payable at signup and renews monthly at the agreed price unless cancelled. Your quote confirms the currency, applicable taxes, scope and dates. Existing agreements and separately quoted projects keep their agreed terms. Advertising spend is separate and requires your approval.</p>
      <h2 className="text-xl font-semibold pt-2">Ownership and content</h2>
      <p>On full payment, you own the content and final website we deliver for your business. You are responsible for ensuring any material you supply (text, images, logos) is accurate and that you hold the rights to use it.</p>
      <h2 className="text-xl font-semibold pt-2">Cancellation</h2>
      <p>Our new monthly plans have no minimum term or exit fee. Email info@bluepeek.com.au before the next renewal to stop that charge. We will confirm your end date and handover arrangements. Services continue through the paid period unless you request an earlier stop or the law requires otherwise.</p>
      <p>If you change your mind, we generally do not refund work already completed as agreed. Contact us about any problem or unused prepaid services so we can review them. Nothing here limits statutory rights or remedies, including applicable cooling-off, cancellation, repair, repeat performance, price reduction or refund rights.</p>
      <h2 className="text-xl font-semibold pt-2">Liability</h2>
      <p>We take care to deliver reliable, professional work, but to the extent permitted by law our liability is limited to the fees paid for the service in question. Nothing in these terms excludes rights you have under the Australian Consumer Law.</p>
      <h2 className="text-xl font-semibold pt-2">Contact</h2>
      <p>Questions about these terms? Email <a href={`mailto:${SITE.email}`} style={{ color: 'var(--lapiz)' }}>{SITE.email}</a>.</p>
    </LegalLayout>
  )
}

import type { Metadata } from 'next';
import Script from 'next/script';
import { Section, Eyebrow } from '@/components/ui';
import { pageOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact | Jessie.Life',
  description: 'Have a general question about testing, services, or working together? Get in touch with Jessie.Life.',
  openGraph: pageOpenGraph({
    title: 'Contact | Jessie.Life',
    description: 'Have a general question about testing, services, or working together? Get in touch with Jessie.Life.',
    path: '/contact',
  }),
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-content py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 font-display text-4xl md:text-5xl">Get in Touch</h1>
            <p className="mt-6 font-body text-lg text-ink/80">
              Have a general question? Send a message and we&apos;ll get back to you.
            </p>
          </div>
        </div>
      </section>

      <Section bg="creamLight" className="px-0 sm:px-6 md:px-10">
        <div className="mx-auto min-h-[1010px] w-full max-w-3xl">
          <iframe
            src="https://api.leadconnectorhq.com/widget/form/Gc95h8kuZTONJlOpqoyB"
            style={{ width: '100%', height: '1010px', minHeight: '1010px', border: 'none', borderRadius: '3px' }}
            scrolling="no"
            id="inline-Gc95h8kuZTONJlOpqoyB"
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Website Contact Form"
            data-height="1010"
            data-layout-iframe-id="inline-Gc95h8kuZTONJlOpqoyB"
            data-form-id="Gc95h8kuZTONJlOpqoyB"
            data-cookie-consent="true"
            data-cookie-consent-provider="auto"
            title="Website Contact Form"
          />
        </div>
      </Section>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}

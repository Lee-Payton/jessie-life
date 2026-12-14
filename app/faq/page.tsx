import GetInTouch from '@/components/GetInTouch';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageOpenGraph } from '@/lib/seo';
import { Section, Eyebrow, CtaButton, FinalCta } from '@/components/ui';
import Accordion from '@/components/Accordion';
import { faqPageJsonLd, rebootFaqs, testingFaqs, toAccordionItems } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions: Jessie.Life',
  description:
    'Answers about program scope, labs, payment, remote participation, and metabolic testing for the Midlife Reboot and Metabolic Testing.',
  openGraph: pageOpenGraph({
    title: 'Frequently Asked Questions: Jessie.Life',
    description:
      'Answers about program scope, labs, payment, remote participation, and metabolic testing for the Midlife Reboot and Metabolic Testing.',
    path: '/faq',
  }),
};

export default function FaqPage() {
  const faqJsonLd = JSON.stringify(faqPageJsonLd([...rebootFaqs, ...testingFaqs])).replace(/</g, '\\u003c');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      <section className="bg-cream">
        <div className="container-content py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            <Eyebrow>FAQ</Eyebrow>
            <h1 className="mt-4 font-display text-4xl md:text-5xl">Frequently Asked Questions</h1>
            <p className="mt-6 font-body text-lg text-ink/80">
              Answers to scope, lab, program, payment, remote, and testing questions, grouped by
              service.
            </p>
          </div>
        </div>
      </section>

      <Section bg="creamLight">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl">Midlife Reboot FAQs</h2>
          <div className="mt-6">
            <Accordion items={toAccordionItems(rebootFaqs)} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl md:text-3xl">Metabolic Testing FAQs</h2>
          <div className="mt-6">
            <Accordion items={toAccordionItems(testingFaqs)} />
          </div>
          <div className="mt-8">
            <CtaButton href="/host" variant="secondary">Bring Jessie to Your Location</CtaButton>
          </div>
          <p className="mt-4 font-body text-sm text-ink/70">
            Thinking about hosting? The{' '}
            <Link
              href="/host-guide"
              className="underline underline-offset-2 hover:text-terracotta"
            >
              Host Location Guide
            </Link>{' '}
            covers space, equipment, timing, and safety.
          </p>
        </div>
      </Section>

      <FinalCta
        title="Still have questions?"
        texture="tl"
        actions={
          <>
            <a href="/reboot" className="btn-forest w-full whitespace-nowrap sm:w-auto">
              Explore the Midlife Reboot
            </a>
            <a href="/audit" className="btn-forest-outline w-full whitespace-nowrap sm:w-auto">
              Start With an Audit
            </a>
          </>
        }
      >
        <p>Start with the level of support that fits where you are now.</p>
      </FinalCta>
      <GetInTouch />
    </>
  );
}

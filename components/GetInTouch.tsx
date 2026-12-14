import { Section, CtaButton } from '@/components/ui';

export default function GetInTouch() {
  return (
    <Section spacing="compact" className="text-center">
      <div className="mx-auto max-w-2xl">
        <h2 className="text-3xl md:text-4xl">Have questions? Let&apos;s connect.</h2>
        <p className="mt-6 font-body text-lg text-ink/75">
          Not sure which service is right for you? Interested in testing, working together or
          exploring a wellness partnership? Get in touch.
        </p>
        <div className="mt-8">
          <CtaButton href="/contact">Get in Touch</CtaButton>
        </div>
      </div>
    </Section>
  );
}

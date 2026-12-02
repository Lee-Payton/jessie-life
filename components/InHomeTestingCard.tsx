import Link from 'next/link';

const REQUEST_FORM_URL = 'https://api.leadconnectorhq.com/widget/form/cNKeY7x7Odxc6gkS0VXH';

export default function InHomeTestingCard() {
  return (
    <div id="in-home-testing" className="min-w-0 rounded-lg bg-cream-light p-6 ring-1 ring-ink/5 sm:p-8">
      <h3 className="font-display text-2xl">
        In-Home / Mobile Testing
      </h3>
      <p className="mt-3 font-body text-ink/80">
        Prefer to test at home? RMR and VO₂ Max testing are available by request in{' '}
        <Link
          href="/south-padre-island/rmr-vo2-testing"
          className="underline underline-offset-2 hover:text-terracotta"
        >
          South Padre Island
        </Link>
        , Port Isabel, and nearby areas, subject to availability and equipment
        requirements. An additional fee may apply depending on location and hours requested. Availability and
        equipment requirements are confirmed before scheduling.
      </p>
      <div className="mt-6">
        <a href={REQUEST_FORM_URL} className="btn-primary w-full max-w-full text-center sm:w-auto">
          Request In-Home Testing
        </a>
      </div>
    </div>
  );
}

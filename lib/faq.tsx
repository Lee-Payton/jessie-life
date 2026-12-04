import type { ReactNode } from 'react';
import Link from 'next/link';
import type { QA } from '@/components/Accordion';

type InlinePart = string | { br: true } | { href: string; label: string };

export type FaqItem = {
  q: string;
  a: (string | InlinePart[])[];
};

function renderInline(parts: InlinePart[]): ReactNode {
  return parts.map((part, index) => {
    if (typeof part === 'string') return <span key={index}>{part}</span>;
    if ('br' in part) return <br key={index} />;
    return (
      <Link key={index} href={part.href} className="font-bold text-terracotta">
        {part.label}
      </Link>
    );
  });
}

export function toAccordionItems(items: FaqItem[]): QA[] {
  return items.map((item) => ({
    q: item.q,
    a: item.a.map((paragraph) => (typeof paragraph === 'string' ? paragraph : renderInline(paragraph))),
  }));
}

export function faqAnswerText(item: FaqItem): string {
  return item.a
    .map((paragraph) => {
      if (typeof paragraph === 'string') return paragraph;
      return paragraph
        .map((part) => {
          if (typeof part === 'string') return part;
          if ('br' in part) return '\n';
          return part.label;
        })
        .join('');
    })
    .join('\n\n');
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqAnswerText(item),
      },
    })),
  };
}

export const rebootFaqs: FaqItem[] = [
  {
    q: 'Do I need to be in menopause to join?',
    a: [
      'Not at all. The Midlife Reboot is designed for women in perimenopause, menopause, and postmenopause, including women who want to understand the transition before symptoms become overwhelming. If hormones, metabolism, recovery, or midlife health are changing, the framework can be useful whether you are still cycling or not.',
    ],
  },
  {
    q: 'What if I am already using hormone therapy?',
    a: [
      'That is common. The Reboot works with or without hormone therapy. We can review your symptoms, history, labs, response, lifestyle, and the questions you may want to discuss with the clinician who prescribes your hormones. Jessie does not prescribe medication, but she can help you understand the wider picture so hormone therapy is not being asked to do every job by itself.',
    ],
  },
  {
    q: 'Is this medical care?',
    a: [
      'No. The Midlife Reboot is an educational and health-strategy service. It does not diagnose disease, prescribe medication, provide emergency care, or replace your physician or other licensed medical professionals. Recommendations may include seeking medical evaluation, discussing treatment options with your clinician, or obtaining appropriate testing.',
    ],
  },
  {
    q: 'Can Jessie prescribe my hormones, and what happens if I need a prescriber?',
    a: [
      'No. I do not prescribe or change medications. But that does not mean you are handed a list of recommendations and left to figure out the medical side on your own.',
      'If hormone therapy or another medical conversation is relevant, I can help you understand your options, organize your symptoms, history, labs, goals, and questions, and prepare for a more productive appointment. If you need a different provider, we can look at menopause-informed clinicians and telehealth options that may fit your needs, location, insurance situation, and budget.',
      'If you already have a willing clinician who is less experienced with menopause or hormone therapy, I can help you organize the information, questions, and relevant evidence you bring into that conversation.',
    ],
  },
  {
    q: 'Will I need lab work?',
    a: [
      'Most likely. Annual primary-care labs may cover a useful portion of the basics, but it is uncommon for a new client to arrive with every marker needed for a thorough midlife assessment. We review what you already have first, then identify the additional labs that are likely to improve decisions.',
    ],
  },
  {
    q: 'What if I already have recent blood work?',
    a: [
      'Send the complete reports, including reference ranges and collection dates. We will review what was tested, what can be used, and what is still missing so you do not repeat useful testing unnecessarily. Labs from the previous six months are often the most relevant, but the usefulness of an older result depends on the marker and what has changed since it was collected.',
    ],
  },
  {
    q: 'Can I ask my doctor to order the labs?',
    a: [
      'Yes. You are welcome to ask your medical provider to order appropriate labs, and we will use any complete, recent results that are relevant. In practice, routine visits often cover only part of the panel, insurance coverage can be unpredictable, and you may need additional testing. Reboot clients also have access to my wholesale lab pricing, which can be simpler and may cost less than the out-of-pocket amount after insurance copays, deductibles, or lab markups.',
    ],
  },
  {
    q: 'Are lab costs included in the $1,500 program?',
    a: [
      'No. Lab fees are separate because the testing needed will vary from person to person. For a thorough panel, lab costs typically range from about $250 to $500, with most clients landing somewhere in the middle. Your exact cost depends on what you already have, what is still needed, and which testing will actually improve the strategy.',
      'We review your existing results first so you are not unnecessarily repeating useful testing. When direct ordering is appropriate, Reboot clients also receive access to my wholesale lab pricing.',
    ],
  },
  {
    q: 'How is this different from the blood work my doctor runs every year?',
    a: [
      'Your annual panel is designed to screen for common medical problems and monitor markers your clinician considers relevant. That is valuable, but it may not answer a wider set of questions about insulin, cardiovascular risk, thyroid function, hormone therapy, nutrient status, inflammation, or why several “normal” results may still form a meaningful pattern together.',
      'The Reboot does not replace medical interpretation. It uses a broader health-strategy lens to help you understand what has been measured, what is missing, what deserves follow-up, and how the information connects with symptoms, nutrition, movement, recovery, and long-term goals.',
    ],
  },
  {
    q: 'What if I do not have a Labcorp near me?',
    a: [
      'Labcorp is my preferred option when it is available, but I can order testing through other laboratories when needed. We’ll use the option that makes the most sense based on your location, the testing we need, and cost.',
    ],
  },
  {
    q: 'Do you accept insurance?',
    a: [
      'Jessie does not bill insurance. Program fees and direct-order lab fees are self-pay. You may request documentation for your records, but reimbursement is not guaranteed.',
    ],
  },
  {
    q: 'Can I use HSA or FSA funds?',
    a: [
      'Some clients may be able to use HSA or FSA funds for eligible services or laboratory testing, but rules vary by plan and service. Check with your plan administrator or tax professional before assuming reimbursement.',
    ],
  },
  {
    q: 'Do I need to track food?',
    a: [
      'You may be asked to track food for a limited period when the information would be useful, for example, to assess protein, fiber, energy intake, or nutrient gaps. The goal is insight and education, not permanent surveillance or obsessive restriction. Accommodations can be made for people with a history of disordered eating or for whom tracking would be counterproductive.',
    ],
  },
  {
    q: 'Can I participate remotely?',
    a: [
      'Yes. The consultations, lab review, education, strategy, and implementation support can all be completed remotely.',
      'Resting metabolic rate testing is included in the Midlife Reboot if you are able to attend one of my public testing locations during your program. If you are not near a testing location, you can still complete the full Reboot remotely without the RMR test.',
    ],
  },
  {
    q: 'What is included in the six months?',
    a: [
      'The program includes comprehensive intake, review of available labs, recommendations for additional testing, access to wholesale lab pricing, private consultations, a personalized written strategy, educational resources, implementation support, and follow-up adjustment. The exact consultation schedule and communication boundaries will be listed clearly before enrollment.',
    ],
  },
  {
    q: 'What happens after six months?',
    a: [
      'You leave with the strategy, education, and resources developed during the program. Previous clients can return for an annual or semiannual Midlife Reboot Review for $595 to reassess symptoms, labs, hormones, metabolism, progress, and next priorities.',
    ],
  },
  {
    q: 'What if I am not ready for the full Reboot?',
    a: [
      'Start with the $295 Midlife Metabolism & Hormone Audit. It includes a focused assessment, a 45-minute consultation, and a written roadmap. If you enroll in the Reboot within 14 days, the full Audit fee is applied to the program investment.',
    ],
  },
  {
    q: 'Is the program only about weight loss?',
    a: [
      'No. Body-composition goals can be part of the conversation, but the Reboot is built around health, function, energy, strength, metabolic and cardiovascular resilience, symptom understanding, and long-term independence. It is not a rapid weight-loss program.',
    ],
  },
  {
    q: 'Is this appropriate after a hysterectomy or ovary removal?',
    a: [
      'Yes. Jessie has personal and professional experience with menopause after hysterectomy and ovary removal. The assessment can account for the type of surgery, hormone use, symptoms, health history, and the metabolic, cardiovascular, bone, brain, sexual, and quality-of-life questions that may follow abrupt hormone loss.',
    ],
  },
  {
    q: 'What if I have a complicated medical history?',
    a: [
      'Complete the application honestly. Complexity does not automatically make you a poor fit, but some situations require closer coordination with licensed medical professionals or care that is outside Jessie’s scope. Applications that need a closer look will be reviewed before checkout.',
    ],
  },
];

export const testingFaqs: FaqItem[] = [
  {
    q: 'What is the difference between RMR and VO₂ max testing?',
    a: [
      'RMR testing measures energy use and fuel utilization while you rest. VO₂ max testing measures how much oxygen your body can use during progressively harder exercise and provides information about cardiorespiratory fitness and training intensity.',
    ],
  },
  {
    q: 'How long does testing take?',
    a: [
      'RMR testing itself takes about 10 minutes, with the full appointment running approximately 30 to 40 minutes including setup, time to settle into a resting state, and equipment reset. VO₂ Max testing includes a short warm-up followed by 8 to 12 minutes of active testing and a cool-down, with the full appointment running approximately 40 to 50 minutes. Your booking page will show the full appointment length.',
    ],
  },
  {
    q: 'Is the VO₂ max test hard?',
    a: [
      'It becomes progressively harder and is intended to assess high-level effort. You can stop at any time. The exact protocol will be chosen based on the equipment, your screening information, and the purpose of the test.',
    ],
  },
  {
    q: 'Is this a medical cardiac stress test?',
    a: [
      'No. This is a fitness and wellness metabolic assessment and does not include the full diagnostic monitoring or physician supervision of a hospital cardiopulmonary exercise test. People with known or suspected cardiovascular or pulmonary disease, unexplained exertional symptoms, or other safety concerns should seek medical evaluation and may need a clinical test instead.',
    ],
  },
  {
    q: 'How should I prepare?',
    a: [
      'For RMR, arrive after a normal overnight fast (preferably 10 to 12 hours, at least 7), avoid caffeine, stimulants, and nicotine beforehand, and avoid hard exercise for 24 hours. Morning testing is preferred.',
      'For VO₂ Max, arrive normally fueled and hydrated rather than fasted, finish food or caloric beverages at least 4 hours beforehand, keep caffeine to your normal low earlier-day amount, and avoid hard exercise for 24 hours. Wear comfortable clothing and the shoes you normally train in.',
      'You will receive complete preparation instructions after booking.',
    ],
  },
  {
    q: 'Do standalone tests include personalized recommendations?',
    a: [
      'Standalone testing includes the measurement and standard report. It does not include a customized hormone, nutrition, supplement, or full health consultation. Choose the Midlife Metabolism & Hormone Audit or Midlife Reboot when you want the data interpreted inside your broader health picture.',
    ],
  },
  {
    q: 'Can I retest?',
    a: [
      'Yes. Retesting can be useful after a meaningful period of training, nutrition change, recovery, or health improvement. The best interval depends on the goal and the size of the change you are trying to measure.',
    ],
  },
  {
    q: 'Can I add VO₂ Max testing to the Midlife Metabolism & Hormone Audit?',
    a: [
      'Yes. VO₂ Max testing can be added to the Audit for $150, giving you cardiorespiratory fitness, training-zone, and fuel-use data alongside your resting metabolic and hormone assessment.',
    ],
  },
  {
    q: 'Can my gym, studio, office, clinic, or retreat host testing?',
    a: [
      'Yes. Jessie offers scheduled pop-ups and custom events for organizations with suitable space, equipment, and participant interest. Visit the host page to request information.',
    ],
  },
  {
    q: 'What is your cancellation and rescheduling policy?',
    a: [
      [
        'Metabolic testing requires advance preparation and may only be available on specific testing dates, so cancellation and rescheduling terms depend on how close you are to your appointment. Virtual consultations have separate rescheduling terms.',
        { br: true },
        { br: true },
        'Please review the full ',
        { href: '/booking-policy', label: 'Booking, Cancellation & Rescheduling Policy' },
        ' before scheduling.',
      ],
    ],
  },
];

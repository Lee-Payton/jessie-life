import type { Metadata } from 'next';
import Image from 'next/image';
import { Section, Eyebrow, CheckList, CtaButton } from '@/components/ui';
import { ContourLines, SprigDoodle, MoleculeDoodle } from '@/components/decor';
import { pageOpenGraph } from '@/lib/seo';
import { links } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The Midlife Reboot: Jessie.Life',
  description:
    'A six-month, lab-guided health strategy for women navigating perimenopause, menopause, hormone therapy, metabolism changes, and burnout. $1,500. Lab fees separate.',
  openGraph: pageOpenGraph({
    title: 'The Midlife Reboot: Jessie.Life',
    description:
      'A six-month, lab-guided health strategy for women navigating perimenopause, menopause, hormone therapy, metabolism changes, and burnout. $1,500. Lab fees separate.',
    path: '/reboot',
  }),
};

export default function RebootPage() {
  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden bg-cream">
        <ContourLines className="pointer-events-none absolute -right-24 -top-24 hidden h-96 w-96 text-forest/[0.05] lg:block" />
        <div className="container-content relative grid items-center gap-12 pb-0 pt-14 md:grid-cols-2 md:pb-0 md:pt-20">
          <div>
            <Eyebrow>The Flagship Program</Eyebrow>
            <h1 className="mt-4 text-4xl leading-[1.1] md:text-5xl">The Midlife Reboot</h1>
            <p className="mt-6 font-body text-lg text-ink/80">
              If midlife has changed your energy, sleep, strength, body composition, recovery,
              mood, sex drive, or simply how you feel in your body, the Midlife Reboot is about
              helping you feel comfortable in your body again.
            </p>
            <p className="mt-4 font-body text-lg text-ink/80">
              The goal is simple: better sleep. More energy. Less brain fog. More strength. Fewer
              disruptive menopause symptoms. Healthier lab markers. More control over your body
              composition goals.
            </p>
            <p className="mt-4 font-body text-lg text-ink/80">
              And the knowledge, confidence, strategies, and resources to know what works for your
              body and what to do when things change.
            </p>
            <p className="mt-6 font-body text-sm font-bold text-forest">
              Six months • $1,500 + Lab fees • Payment plan available
            </p>
            <div className="mt-8">
              <CtaButton href={links.rebootApply}>Apply for the Midlife Reboot</CtaButton>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/reboot-freedom.jpg"
              alt="Jessie on a palm-lined promenade"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        </div>
      </section>

      {/* Section 2 — When Everything Starts Feeling Connected */}
      <Section
        decor={
          <ContourLines className="pointer-events-none absolute -bottom-28 -left-24 hidden h-96 w-96 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">
            Midlife has a way of turning separate issues into one bigger conversation.
          </h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              Your sleep is not separate from your hormones. Your stress response is not
              separate from your blood sugar. Your energy is not separate from your thyroid,
              iron, inflammation, nutrition, recovery, or nervous system. Your strength is not
              separate from your metabolism, bone health, pain, and long-term independence.
            </p>
            <p>
              That is why generic midlife advice can feel so frustrating. It treats hormones,
              labs, symptoms, nutrition, exercise, stress, and long-term health like separate
              checklists, when in real life, they are constantly influencing each other.
            </p>
            <p>
              This does not mean everything is &ldquo;just menopause.&rdquo; It means this phase
              of life deserves a more connected strategy: one that looks at your patterns,
              priorities, history, and goals before deciding what to do next.
            </p>
          </div>
        </div>
      </Section>

      {/* Section 3 — A Strategy for the Whole Picture */}
      <Section
        bg="creamDark"
        decor={
          <SprigDoodle className="pointer-events-none absolute -right-6 top-10 hidden h-44 w-36 rotate-12 text-forest/[0.06] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">You don&rsquo;t need a shortcut. You need a strategy.</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              The Midlife Reboot is a six-month, one-to-one health-strategy process for women
              who want to understand their midlife biology and make more informed, sustainable
              decisions about hormones, metabolism, nutrition, strength, energy, recovery, and
              long-term health.
            </p>
            <p>
              We start with your symptoms, history, labs, hormone questions, lifestyle, stress
              load, goals, and the things you have already tried. Then we look for the patterns.
            </p>
            <p>
              The goal is not to chase every possible problem. It is to build a clear,
              prioritized plan that fits your body, your capacity, your preferences, and the
              life you are actually trying to live.
            </p>
          </div>
        </div>
      </Section>

      {/* What Changes — placed after the strategy section so the shift it describes lands right after the promise */}
      <Section
        bg="creamLight"
        decor={
          <MoleculeDoodle className="pointer-events-none absolute -bottom-10 right-10 hidden h-48 w-52 text-forest/[0.06] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">What changes</h2>
          <p className="mt-4 font-body text-lg text-ink/80">
            The Reboot is designed to help you move from scattered effort to a more connected,
            prioritized strategy, so that you can achieve:
          </p>
          <div className="mt-6">
            <CheckList
              items={[
                'Better sleep and more energy',
                'Better focus and less brain fog',
                'Fewer menopause symptoms, from hot flashes and palpitations to the less obvious ones that often get missed',
                'More strength, muscle, and better recovery',
                'Improved metabolic health and healthier lab markers',
                'More control over your body composition goals',
                'More interest in sex and better sexual wellbeing',
                'More confidence navigating hormones, healthcare, and what your body needs',
              ]}
            />
          </div>
          <p className="mt-6 font-body text-lg text-ink/80">
            By the end, the goal is to feel less like you are reacting to your body and more like
            you know how to work with it.
          </p>
        </div>
      </Section>

      {/* Section 4 — What We Look At */}
      <Section
        decor={
          <ContourLines className="pointer-events-none absolute -left-28 top-1/2 hidden h-80 w-80 -translate-y-1/2 text-forest/[0.04] lg:block" />
        }
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl">What we look at</h2>
          <p className="mt-4 font-body text-lg text-ink/80">
            The Reboot looks at the pieces that influence how you feel, function, recover, and
            age, not just one symptom or one lab marker.
          </p>
          <div className="mt-8 grid gap-x-10 gap-y-9 md:grid-cols-2">
            {[
              ['Hormones & Symptoms', 'Perimenopause, menopause, hysterectomy, hormone therapy, symptom patterns, and reproductive health history. Preparing for appointments, identifying useful questions or data, and finding menopause-informed prescribers.'],
              ['Metabolism and cardiovascular health', 'Blood sugar, insulin, lipids, body composition, resting metabolism, cardiorespiratory fitness, and risk factors easy to miss when the conversation is reduced to weight.'],
              ['Nutrition and nutrient status', 'Protein, energy intake, food quality, nutrient gaps, digestion, absorption, and whether your current approach supports the body you are asking to function.'],
              ['Strength, bone, and physical resilience', 'Muscle, bone, mobility, stability, recovery, exercise tolerance, and the physical capacity that protects your freedom and independence.'],
              ['Energy, sleep, and nervous-system load', 'The factors that determine whether your plan is restorative and sustainable, or one more demand on an already overloaded system.'],
              ['Your real life', 'Work, travel, caregiving, relationships, schedule, personality, executive function, and the things no generic protocol bothers to ask about.'],
            ].map(([title, body]) => (
              <div key={title} className="border-t border-terracotta/25 pt-4">
                <h3 className="font-display text-xl font-semibold text-terracotta">{title}</h3>
                <p className="mt-2 font-body text-ink/70">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Section 5 — How the Reboot Works */}
      <Section
        bg="creamLight"
        decor={
          <SprigDoodle className="pointer-events-none absolute -bottom-6 -left-4 hidden h-48 w-40 -rotate-12 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">How the Reboot Works</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              The Midlife Reboot is not a one-call lab review or a pile of recommendations you
              are supposed to figure out on your own.
            </p>
            <p>
              It is a structured six-month process that moves from assessment to strategy to
              implementation, with enough education, follow-up, and troubleshooting support to
              help the plan work in your actual life.
            </p>
          </div>

          <p className="eyebrow mt-10 text-sm text-terracotta">The Process</p>
          <div className="mt-4 space-y-4 font-body text-lg text-ink/80">
            <p>
              First, we gather the right information: your symptoms, history, current labs,
              hormone questions, lifestyle, goals, and the factors that shape how you actually
              follow through.
            </p>
            <p>
              Then we decide what additional lab work or data would meaningfully improve the
              plan, without repeating testing unnecessarily.
            </p>
            <p>
              Once your information is complete, I build your <strong>Optimal Health Blueprint</strong>
              : a personalized written strategy that connects your labs, symptoms, history,
              metabolism, hormones, nutrition, strength, recovery, and long-term health
              priorities.
            </p>
            <p>
              From there, we turn the recommendations into a realistic implementation plan.
              You&rsquo;ll have time to review the blueprint, identify what feels easy, what feels
              harder, and where friction is likely to show up, so we can prioritize the next
              steps instead of pretending everything needs to happen at once.
            </p>
            <p>
              And then we follow up, troubleshoot, and adjust as your body and real life respond.
            </p>
          </div>

          <p className="eyebrow mt-10 text-sm text-terracotta">What Is Included</p>
          <div className="mt-4">
            <CheckList
              items={[
                'Comprehensive midlife health, symptom, hormone, medication, supplement, lifestyle, nutrition, movement, sleep, stress, and goal intake',
                'Implementation and support style assessment to help shape a strategy that fits how you actually operate',
                'Private intake consultation to clarify your history, priorities, and meaningful testing gaps',
                'Review of available laboratory results so useful testing is not repeated unnecessarily',
                'Access to wholesale lab ordering and pricing for recommended blood work when appropriate',
                'Support navigating hormone and menopause care, including preparing for medical appointments and accessing appropriate prescriber or telehealth options when needed',
                'Curated educational resources before your results session so the blueprint is easier to understand and use',
                'Personalized Optimal Health Blueprint connecting your symptoms, history, labs, hormone questions, metabolism, nutrition, strength, recovery, and long-term health priorities',
                'Results and recommendations session to walk through the blueprint and answer questions',
                'Strategy and implementation session to prioritize recommendations, identify obstacles, and create a realistic timeline',
                'Chat support for troubleshooting, friction, questions, and real-life obstacles during the six-month program',
                'Follow-up / next-steps consultation later in the program to review progress, adjust the strategy, and decide whether follow-up labs or next-level changes make sense',
                'Practice Better client portal access for forms, scheduling, resources, communication, and program materials',
              ]}
            />
          </div>
        </div>
      </Section>

      {/* Section 7 — Is This Right for You */}
      <Section
        bg="creamDark"
        decor={
          <ContourLines className="pointer-events-none absolute -right-24 -top-24 hidden h-96 w-96 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl">Is this right for you?</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-lg text-ink">The Midlife Reboot may be a good fit if:</h3>
              <div className="mt-4">
                <CheckList
                  items={[
                    'You want a strategy based on your current physiology, health history, and real life',
                    'You are tired of fads, conflicting advice, and figuring everything out alone',
                    'You want to understand hormone therapy without pretending hormones are the only thing that matter',
                    'You are open to lab work, tracking, and experimentation when it would be useful',
                    'You value strength, energy, function, resilience, and long-term independence',
                    'You have a complicated health history and want help organizing the moving pieces',
                    'You are ready to participate honestly and adjust the plan as we learn more',
                  ]}
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg text-ink">This is probably not the right fit if:</h3>
              <div className="mt-4">
                <CheckList
                  variant="cross"
                  items={[
                    'You only want a rapid weight-loss plan or a guaranteed outcome',
                    'You are looking for diagnosis, prescribing, emergency care, or a replacement for your medical team',
                    'You want a rigid protocol to follow without discussion, testing, or adjustment',
                    'You are unwilling to complete needed forms, gather labs, or pay separate laboratory costs when appropriate',
                    'You need intensive daily coaching rather than strategic guidance and troubleshooting support',
                    'The $1,500 investment is not currently feasible',
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 8 — Start With the Audit Instead */}
      <Section
        bg="creamLight"
        className="text-center"
        decor={
          <MoleculeDoodle className="pointer-events-none absolute -left-8 top-8 hidden h-44 w-48 -rotate-6 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl">Not ready for six months of support? Start with clarity.</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              The Midlife Metabolism & Hormone Audit is a focused option for women who want objective
              metabolic testing, a private consultation, and a written roadmap before deciding
              what comes next.
            </p>
            <p>
              It is not the full Reboot, and it does not include ongoing implementation support.
              But it can help you understand what may deserve attention now, what questions are
              worth asking, and whether a longer strategy makes sense.
            </p>
            <p>
              Enroll in the Midlife Reboot within 14 days of your Audit consultation, and the
              full $295 Audit fee will be applied to your program investment.
            </p>
          </div>
          <div className="mt-8">
            <CtaButton href="/audit" variant="secondary">Start With the Midlife Metabolism & Hormone Audit</CtaButton>
          </div>
        </div>
      </Section>

      {/* Section 9 — Investment */}
      <Section
        decor={
          <SprigDoodle className="pointer-events-none absolute right-8 top-8 hidden h-44 w-36 rotate-6 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">$1,500 for six months</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p className="font-display text-2xl text-terracotta">It&rsquo;s time for your Midlife Reboot.</p>
            <p>
              Midlife can be the point where your health starts making your world smaller, or the
              point where you understand your body well enough to build something stronger. The
              goal is to make the next chapter healthier, more capable, and more enjoyable.
            </p>
            <p>Payment plan: 4 payments of $400</p>
            <p>
              Previous Reboot clients may return for an annual or semiannual Midlife Reboot
              Review for $595.
            </p>
          </div>
          <div className="mt-8">
            <CtaButton href={links.rebootApply}>Apply for the Midlife Reboot</CtaButton>
          </div>
        </div>
      </Section>

      {/* Section 10 — Why I Built This */}
      <Section
        bg="creamDark"
        decor={
          <ContourLines className="pointer-events-none absolute -bottom-28 -left-20 hidden h-96 w-96 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Why I built this</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              I built the Midlife Reboot because midlife health gets messy when hormones,
              symptoms, labs, metabolism, stress, sleep, strength, nutrition, and real life are
              all changing at the same time, and most advice only looks at one piece of the
              picture.
            </p>
            <p>
              My work combines functional health strategy, lab review, hormone and menopause
              education, and real-life implementation support, with a deep respect for the fact
              that the plan has to work for the person living inside the body.
            </p>
          </div>
          <div className="mt-8">
            <CtaButton href="/about" variant="secondary">Read More About Jessie</CtaButton>
          </div>
        </div>
      </Section>

      {/* Section 11 — Questions before you apply (short FAQ + link) */}
      <Section
        decor={
          <MoleculeDoodle className="pointer-events-none absolute -bottom-8 right-12 hidden h-44 w-48 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl">Questions before you apply?</h2>
          <p className="mt-4 font-body text-lg text-ink/80">
            The most common questions (labs, existing hormone therapy, medical scope, remote
            participation, payment, the Audit, and what happens after six months) are answered
            in detail on the FAQ page.
          </p>
          <div className="mt-8">
            <CtaButton href="/faq" variant="secondary">Read All Frequently Asked Questions</CtaButton>
          </div>
        </div>
      </Section>

      {/* Section 12 — Final CTA */}
      <Section
        bg="creamLight"
        className="text-center"
        decor={
          <ContourLines className="pointer-events-none absolute -right-24 -bottom-24 hidden h-96 w-96 text-forest/[0.05] lg:block" />
        }
      >
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl">You do not have to keep piecing this together alone.</h2>
          <div className="mt-6 space-y-4 font-body text-lg text-ink/80">
            <p>
              If your body feels different, your old strategies are no longer working, or your
              health feels more complicated than it used to, the next step is not another random
              experiment.
            </p>
            <p>
              It is a clearer picture, a better strategy, and support for turning that strategy
              into something you can actually live with.
            </p>
          </div>
          <div className="mt-8">
            <CtaButton href={links.rebootApply}>Apply for the Midlife Reboot</CtaButton>
          </div>
        </div>
      </Section>
    </>
  );
}

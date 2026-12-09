'use client';

import TextReveal from './annnimate/text-reveal/text-reveal';

export interface TestimonialItem {
  id: string;
  index: string;
  quote: string;
  author: string;
  initials: string;
  role: string;
  projectType: string;
}

// Dummy placeholder testimonials — replace names, roles, and quotes with real client feedback.
const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    index: '01',
    quote:
      'Gowtham turned a complex set of offerings into a crisp, fast website our team actually feels proud to share. Every detail felt intentional from day one.',
    author: 'Karthik Subramanian',
    initials: 'KS',
    role: 'Founder, Placeholder Education Group',
    projectType: 'Web Design & Next.js',
  },
  {
    id: 'testimonial-2',
    index: '02',
    quote:
      'Working directly with the person designing and coding the product saved weeks of handoff back-and-forth. Motion feels effortless and pages load instantly.',
    author: 'Ananya Rao',
    initials: 'AR',
    role: 'Product Lead, Placeholder Enterprise',
    projectType: 'Design System & Motion',
  },
  {
    id: 'testimonial-3',
    index: '03',
    quote:
      'Rare balance of visual taste and engineering discipline. Inbound inquiries noticeably improved within the first month after launching the new site.',
    author: 'Vikram Nair',
    initials: 'VN',
    role: 'Managing Director, Placeholder Studio',
    projectType: 'Brand Site Rebuild',
  },
];

interface TestimonialsSectionProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  headingMuted?: string;
  testimonials?: TestimonialItem[];
}

export default function TestimonialsSection({
  id = 'testimonials',
  eyebrow = 'Client Words',
  heading = 'Trusted by founders',
  headingMuted = 'and product teams.',
  testimonials = DEFAULT_TESTIMONIALS,
}: TestimonialsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="px-[var(--site-margin)] py-[clamp(4.5rem,8vw,7rem)]"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mb-[clamp(2.25rem,4.5vw,3.5rem)] flex flex-col gap-5 border-b border-[var(--site-line)] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <TextReveal
              variant="inline"
              as="p"
              type="words"
              start="top 88%"
              stagger={0.04}
              className="type-eyebrow mb-3 text-[var(--site-grey)]"
            >
              {eyebrow}
            </TextReveal>

            <h2 id={`${id}-heading`} className="type-h2 text-[var(--site-ink)]">
              <TextReveal
                variant="inline"
                as="span"
                type="words"
                start="top 86%"
                stagger={0.05}
              >
                {heading}
              </TextReveal>{' '}
              <TextReveal
                variant="inline"
                as="span"
                type="words"
                start="top 86%"
                delay={0.12}
                stagger={0.05}
                className="text-[var(--site-muted)]"
              >
                {headingMuted}
              </TextReveal>
            </h2>
          </div>

          <p className="type-body max-w-[34ch] text-[var(--site-grey)]">
            A few notes from recent collaborations on clarity, pace, and launch
            execution.
          </p>
        </div>

        {/* Clean 3-Column Editorial Quote Grid */}
        <div className="grid grid-cols-1 gap-[clamp(1rem,2vw,1.5rem)] md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between gap-8 rounded-[20px] border border-[var(--site-line)] bg-[var(--site-tile)] p-6 sm:p-8"
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="font-serif text-[1.1rem] text-[var(--site-accent)] tabular-nums">
                    {item.index}
                  </span>
                  <span className="rounded-full border border-[var(--site-line)] bg-[var(--site-bg)] px-3 py-1 text-[0.75rem] text-[var(--site-grey)]">
                    {item.projectType}
                  </span>
                </div>

                <blockquote className="text-[clamp(1.02rem,1.2vw,1.15rem)] leading-[1.55] tracking-[-0.01em] text-[var(--site-ink)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="flex items-center gap-3.5 border-t border-[var(--site-line)] pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--site-accent)]/10 text-[0.8rem] font-medium text-[var(--site-accent)]"
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-[0.95rem] font-medium text-[var(--site-ink)]">
                    {item.author}
                  </p>
                  <p className="type-caption text-[var(--site-grey)]">
                    {item.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

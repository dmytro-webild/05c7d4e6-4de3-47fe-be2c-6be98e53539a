import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Logo = { name: string; logoSrc?: string; href?: string };

type SocialProofLogoTrayProps = {
  description: string;
  items: Logo[];
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const SocialProofLogoTray = ({ description, items, cta, ariaLabel, className }: SocialProofLogoTrayProps) => {
  const reduce = useReducedMotion();
  const count = items.length;
  const columns = count <= 6 ? count : count % 4 === 0 ? 4 : count % 5 === 0 ? 5 : 6;

  const preloadRef = useRef<HTMLElement>(null);
  usePreloadImages(preloadRef);

  return (
    <section ref={preloadRef} aria-label={ariaLabel ?? description} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6 lg:gap-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ type: "spring", bounce: 0.2, duration: 1 }}
          className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
        >
          <p className="min-w-0 text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground [overflow-wrap:anywhere]">{description}</p>
          {cta && (
            <a href={cta.href} className="btn-link shrink-0 whitespace-nowrap">
              {cta.text}
              <ArrowRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
            </a>
          )}
        </motion.div>
        <ul
          style={{ "--cols": columns } as CSSProperties}
          className={cn(
            "grid gap-x-6 gap-y-10 rounded-[var(--radius-card)] bg-secondary px-[clamp(1.5rem,4vw,4rem)] py-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]",
            count === 1 ? "grid-cols-1" : count % 3 === 0 && count !== 6 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-3",
          )}
        >
          {items.map((item, index) => {
            const step = Math.min(index % columns, 4);
            const content = item.logoSrc ? (
              <Media
                src={item.logoSrc}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="max-h-[clamp(1.75rem,3vw,2.75rem)] w-auto max-w-full object-contain opacity-60 grayscale"
              />
            ) : (
              <p className="max-w-full text-balance text-center text-[length:calc(var(--text-h3)*0.75)] leading-[1.15] tracking-[-0.03em] text-muted-foreground [overflow-wrap:anywhere]">
                {item.name}
              </p>
            );
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.9 - step * 0.1, delay: 0.1 + step * 0.1 }}
                className="flex min-w-0 items-center justify-center"
              >
                {item.href ? (
                  <a href={item.href} className="flex max-w-full items-center justify-center transition-opacity duration-300 hover:opacity-70">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default SocialProofLogoTray;

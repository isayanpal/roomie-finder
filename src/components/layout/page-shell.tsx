import { cn } from "@/lib/utils";

interface PageShellProps {
  children: React.ReactNode;
  /** Tailwind max-width class for the content column. */
  width?: string;
  /** Extra classes for the content column (e.g. vertical centering). */
  className?: string;
}

/**
 * Full-bleed page wrapper shared by every inner page.
 *
 * - Breaks out of the layout's `max-w-7xl` container.
 * - Slides under the sticky navbar (72px = pt-4 + h-14) so the ambient
 *   background runs behind it instead of leaving a blank strip.
 * - Draws the same grid + gold glow background used on the home page.
 */
export default function PageShell({
  children,
  width = "max-w-6xl",
  className,
}: PageShellProps) {
  return (
    <div className="relative left-[calc(-50vw+50%)] -mt-[72px] min-h-screen w-screen overflow-hidden pt-[72px] text-[#100e06] selection:bg-[#d2b53b]/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#100e06_1px,transparent_1px),linear-gradient(to_bottom,#100e06_1px,transparent_1px)] bg-[size:56px_56px] opacity-[0.03] [mask-image:radial-gradient(ellipse_70%_45%_at_50%_0%,black,transparent)]" />
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#ebd98d] opacity-30 mix-blend-multiply blur-3xl" />
        <div className="absolute -right-10 top-24 h-80 w-80 rounded-full bg-[#d2b53b] opacity-15 mix-blend-multiply blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-[#ebd060] opacity-15 mix-blend-multiply blur-3xl" />
      </div>

      <div
        className={cn(
          "relative z-10 mx-auto w-full px-4 py-8 sm:px-6 md:py-12",
          width,
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

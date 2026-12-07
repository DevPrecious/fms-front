import Image from "next/image";
import Link from "next/link";
import {
  PERSONAL_TRACKER_HREF,
  trackerFeatures,
  trackerIcons,
  trackerImages,
} from "@/components/personal-tracker-data";

function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/** Homepage "Who we are": a compact note that FMS now makes tracking personal. */
export function PersonalTrackerSpotlight() {
  return (
    <Link
      href={PERSONAL_TRACKER_HREF}
      className="group mt-12 grid overflow-hidden border border-slate-200 bg-slate-50 transition-colors hover:border-brand-500 sm:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr_auto]"
    >
      <div className="relative h-48 bg-white sm:h-full">
        <Image
          src={trackerImages.product}
          alt="FMS Africa personal GPS tracker"
          fill
          sizes="(max-width: 640px) 100vw, 240px"
          className="scale-[1.55] object-cover object-[50%_55%] transition-transform duration-500 group-hover:scale-[1.62]"
        />
      </div>
      <div className="p-6 sm:p-8">
        <span className="inline-block bg-brand-500 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-950">
          New for families
        </span>
        <h3 className="mt-4 text-xl font-bold leading-snug text-navy-900">
          The same tracking we trust for fleets, now for the people you love.
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Our 4G LTE personal GPS tracker gives children and older relatives
          an SOS button, two-way calling and live location — with up to five
          days of battery.
        </p>
      </div>
      <div className="flex items-center px-6 pb-6 sm:col-start-2 sm:px-8 lg:col-start-auto lg:pb-0 lg:pl-0">
        <span className="inline-flex items-center gap-2 bg-navy-900 px-5 py-3 text-sm font-bold text-white transition-colors group-hover:bg-navy-700">
          Meet the tracker
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  );
}

/** Homepage "What we do": a full-width product band under the solution cards. */
export function PersonalTrackerSolutionBand() {
  const highlights = trackerFeatures.filter((f) =>
    ["sos", "call", "location", "battery"].includes(f.icon),
  );

  return (
    <div className="mt-5 grid overflow-hidden bg-navy-950 lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col justify-center p-8 sm:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-500">
          <span className="mr-2 inline-block h-2 w-2 bg-brand-500" />
          Personal GPS Tracker
        </p>
        <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
          Help is one press away — for kids, parents and grandparents.
        </h3>
        <p className="mt-4 max-w-lg text-sm leading-7 text-white/70">
          A light, water-resistant 4G tracker with an SOS panic button and
          two speed-dial keys. Clip it to a school bag or wear it on a
          lanyard, and follow every trip live from your phone.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {highlights.map((feature) => (
            <li key={feature.title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-white/10 text-brand-500">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {trackerIcons[feature.icon]}
                </svg>
              </span>
              <span className="text-sm font-semibold text-white">
                {feature.title}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href={PERSONAL_TRACKER_HREF}
            className="inline-flex items-center gap-2 bg-brand-500 px-6 py-3 text-sm font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-brand-400"
          >
            Learn more
            <Arrow />
          </Link>
          <Link
            href="/about-us/contact-us"
            className="border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Request a quote
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-navy-900">
        <Link
          href={PERSONAL_TRACKER_HREF}
          className="group relative block aspect-square overflow-hidden lg:aspect-auto"
        >
          <Image
            src={trackerImages.seniors}
            alt="An older man wearing the personal tracker on a lanyard in Lagos"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-[70%_50%] transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 bg-white px-2.5 py-1 text-xs font-bold text-navy-950">
            For seniors
          </span>
        </Link>
        <Link
          href={PERSONAL_TRACKER_HREF}
          className="group relative block aspect-square overflow-hidden lg:aspect-auto"
        >
          <Image
            src={trackerImages.kids}
            alt="A schoolboy with the personal tracker clipped to his backpack"
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover object-[75%_50%] transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 bg-white px-2.5 py-1 text-xs font-bold text-navy-950">
            For kids
          </span>
        </Link>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ConsultationCta from "@/components/consultation-cta";
import { footerContact } from "@/components/site-data";
import {
  trackerFeatures,
  trackerFootnote,
  trackerIcons,
  trackerImages,
  trackerQuickStats,
  trackerSpecs,
} from "@/components/personal-tracker-data";

export const metadata: Metadata = {
  title: "Personal GPS Tracker",
  description:
    "A 4G LTE personal GPS tracker with an SOS panic button, two-way calling and live location — peace of mind for families with children and older relatives in Nigeria.",
};

function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`text-xs font-bold uppercase tracking-widest ${
        dark ? "text-brand-500" : "text-navy-600"
      }`}
    >
      <span className="mr-2 inline-block h-2 w-2 bg-brand-500" />
      {children}
    </p>
  );
}

function CheckItem({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-brand-500 text-navy-950">
        <svg
          className="h-3 w-3"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <span className={`text-sm leading-6 ${dark ? "text-white/80" : "text-slate-600"}`}>
        {children}
      </span>
    </li>
  );
}

const buttons = [
  {
    number: "1",
    title: "Call contact one",
    body: "One press rings the first speed-dial contact — a daughter, a son or a parent.",
    theme: "bg-white text-navy-950",
  },
  {
    number: "2",
    title: "Call contact two",
    body: "A second speed-dial button for another trusted family member or carer.",
    theme: "bg-white text-navy-950",
  },
  {
    number: "SOS",
    title: "Alert the family",
    body: "Hold SOS to send an alert with the wearer's live location to every emergency contact.",
    theme: "bg-[#f26b21] text-white",
  },
];

export default function PersonalTrackerPage() {
  const whatsappHref = footerContact.whatsapp;

  return (
    <div className="bg-white">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
          <p className="text-sm text-slate-500">
            <Link href="/services" className="transition-colors hover:text-navy-950">
              Services
            </Link>
            <span aria-hidden="true"> &gt; </span>
            <span className="text-navy-950">Personal Tracker</span>
          </p>

          <div className="mt-8 grid items-center gap-10 pb-16 lg:grid-cols-2 lg:gap-16 lg:pb-24">
            <div>
              <span className="inline-flex items-center gap-2 bg-navy-950 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-500">
                <span className="h-1.5 w-1.5 bg-brand-500" aria-hidden="true" />
                New · 4G LTE Personal GPS Tracker
              </span>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-navy-950 sm:text-5xl lg:text-6xl">
                Peace of mind, <span className="text-brand-600">in their pocket.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                A pocket-sized tracker with an SOS button, two-way calling and
                live GPS — so the people you love can get help in one press,
                and you always know they are safe.
              </p>
              <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">
                Built by FMS Africa Nigeria on the same tracking expertise
                that keeps vehicles and assets safe across Africa —
                now made for families.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/about-us/contact-us"
                  className="bg-brand-500 px-6 py-3.5 text-sm font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-brand-400"
                >
                  Request a quote
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-navy-900 px-6 py-3.5 text-sm font-bold text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
                >
                  Ask us on WhatsApp
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-4 gap-4 border-t border-slate-200 pt-6">
                {trackerQuickStats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="text-xl font-bold tracking-tight text-navy-950 sm:text-2xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-xs text-slate-500">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative">
              <div
                className="absolute -right-4 -top-4 hidden h-full w-full bg-brand-500 lg:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden bg-slate-50">
                <Image
                  src={trackerImages.product}
                  alt="The FMS Africa 4G LTE personal GPS tracker with buttons 1, 2 and an orange SOS button"
                  width={1299}
                  height={1211}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────── */}
      <section className="border-y border-slate-200 bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Eyebrow>Everything in one small device</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl">
              Light, tough and simple enough for anyone to use.
            </h2>
          </div>

          <div className="mt-12 grid gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {trackerFeatures.map((feature) => (
              <div key={feature.title} className="bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center bg-navy-950 text-brand-500">
                  <svg
                    className="h-6 w-6"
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
                <h3 className="mt-6 text-base font-bold text-navy-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Seniors ────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src={trackerImages.seniors}
              alt="A smiling older man in Lagos wearing the tracker on a lanyard, with speed-dial and SOS buttons explained"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div>
            <Eyebrow>For seniors &amp; their families</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl">
              Independence for them. Peace of mind for you.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Worn on a lanyard or kept in a pocket, the tracker lets parents
              and grandparents keep their routines — the morning walk, the
              market, church — while you can see they are fine. Big, simple
              buttons mean there is nothing to learn.
            </p>
            <ul className="mt-8 space-y-4">
              <CheckItem>Press 1 or 2 to call a family member — no phone to unlock.</CheckItem>
              <CheckItem>SOS sends their live location to the family instantly.</CheckItem>
              <CheckItem>Two-way calls through the device, hands-free.</CheckItem>
              <CheckItem>Only 81 g, with up to 5 days between charges.</CheckItem>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Kids ───────────────────────────────────────────── */}
      <section className="bg-navy-950">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="lg:order-2">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={trackerImages.kids}
                  alt="A schoolboy with the tracker clipped to his backpack, and a phone showing 'Arrived at school'"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
            <div className="lg:order-1">
              <Eyebrow dark>GPS tracker for kids</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Know they got to school safe.
              </h2>
              <p className="mt-5 text-base leading-7 text-white/75">
                Clip it to the school bag and follow every trip — from home to
                school and back. No screen and no games, so it is a safety
                device, not a distraction.
              </p>
              <ul className="mt-8 space-y-4">
                <CheckItem dark>Live location on your phone, updated in real time.</CheckItem>
                <CheckItem dark>SOS alerts mum and dad with the child&apos;s location.</CheckItem>
                <CheckItem dark>Only approved callers can reach the device.</CheckItem>
                <CheckItem dark>Water-resistant (IP65) for rainy school runs.</CheckItem>
              </ul>
              <Link
                href="/about-us/contact-us"
                className="mt-10 inline-block bg-brand-500 px-6 py-3.5 text-sm font-bold text-navy-900 transition-all hover:-translate-y-0.5 hover:bg-brand-400"
              >
                Get one for your child
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three buttons ──────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl">
            Three buttons. Nothing to learn.
          </h2>
        </div>
        <div className="mt-12 grid gap-px bg-slate-200 sm:grid-cols-3">
          {buttons.map((b) => (
            <div key={b.number} className="bg-slate-50 p-8">
              <span
                className={`flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 text-sm font-bold shadow-sm ${b.theme}`}
              >
                {b.number}
              </span>
              <h3 className="mt-6 text-base font-bold text-navy-950">{b.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Specs ──────────────────────────────────────────── */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Eyebrow>Technical specifications</Eyebrow>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl">
                Lasts up to 5 days.
              </h2>
              <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                {trackerSpecs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-6 py-4">
                    <dt className="text-sm text-slate-500">{spec.label}</dt>
                    <dd className="text-right text-sm font-bold text-navy-950">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-5 text-slate-500">{trackerFootnote}</p>
            </div>
            <div className="overflow-hidden border border-slate-200 bg-white lg:sticky lg:top-36">
              <Image
                src={trackerImages.specs}
                alt="Personal tracker specification sheet: 81 g, 13 mm thin, IP65, 105×62 mm"
                width={1272}
                height={1236}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <ConsultationCta
        headline="Get a personal tracker for your family"
        body="Tell us who it's for — a child, a parent or a grandparent — and our Lagos team will get you set up with the device, SIM and live tracking."
        buttonLabel="Request a quote"
        href="/about-us/contact-us"
      />
    </div>
  );
}

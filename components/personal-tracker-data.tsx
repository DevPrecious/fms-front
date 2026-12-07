import type { ReactNode } from "react";

export const PERSONAL_TRACKER_HREF = "/personal-tracker";

export const trackerImages = {
  product: "/assets/personal-tracker/tracker-product.webp",
  specs: "/assets/personal-tracker/tracker-specs.webp",
  seniors: "/assets/personal-tracker/tracker-seniors.webp",
  kids: "/assets/personal-tracker/tracker-kids.webp",
};

/** Stroke icons (24×24) drawn to match the site's simple line style. */
export const trackerIcons: Record<string, ReactNode> = {
  sos: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5h.01" />
    </>
  ),
  call: (
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
  ),
  location: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  network: (
    <>
      <path d="M4.5 10a11 11 0 0115 0M7.5 13.2a6.5 6.5 0 019 0" />
      <path d="M12 17h.01" />
    </>
  ),
  battery: (
    <>
      <rect x="3" y="7.5" width="16" height="9" rx="1.5" />
      <path d="M21 11v2M6.5 10.5v3M9.5 10.5v3M12.5 10.5v3" />
    </>
  ),
  water: <path d="M12 3.5s6 6.4 6 10.5a6 6 0 01-12 0c0-4.1 6-10.5 6-10.5z" />,
};

export const trackerFeatures = [
  {
    icon: "sos",
    title: "SOS panic button",
    body: "One press alerts the family and shares the wearer's exact location instantly.",
  },
  {
    icon: "call",
    title: "Two-way calling",
    body: "Talk hands-free through the tracker — two speed-dial buttons for the people who matter.",
  },
  {
    icon: "location",
    title: "Live GPS location",
    body: "Follow every trip in real time from your phone, accurate to under 2.5 metres.",
  },
  {
    icon: "network",
    title: "4G LTE",
    body: "Fast, reliable 4G LTE Cat 1 connectivity. A nano-SIM comes in the box.",
  },
  {
    icon: "battery",
    title: "Up to 5-day battery",
    body: "A 2,000 mAh battery with simple magnetic charging — no fiddly ports.",
  },
  {
    icon: "water",
    title: "IP65 water resistant",
    body: "Built for Lagos rain and dust, from the school run to the evening walk.",
  },
] as const;

export const trackerSpecs = [
  { label: "Battery", value: "2,000 mAh Li-polymer" },
  { label: "Standby", value: "Up to 5 days*" },
  { label: "Network", value: "4G LTE Cat 1" },
  { label: "Positioning", value: "GPS · GLONASS · BDS · AGPS" },
  { label: "Accuracy", value: "< 2.5 m CEP" },
  { label: "Operating temp.", value: "−20 °C to 60 °C" },
  { label: "SIM", value: "Nano-SIM (included)" },
  { label: "Charging", value: "Magnetic" },
];

export const trackerQuickStats = [
  { value: "81 g", label: "Weight" },
  { value: "13 mm", label: "Thin" },
  { value: "IP65", label: "Rain & dust" },
  { value: "105×62", label: "mm size" },
];

export const trackerFootnote =
  "*In step-count mode. Battery life varies with tracking interval, calls and signal.";

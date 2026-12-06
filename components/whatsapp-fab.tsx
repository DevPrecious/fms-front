const whatsappIconPath =
  "M12 2.2A9.7 9.7 0 002.3 12c0 1.7.4 3.4 1.3 4.9L2.2 21.8l5-1.3a9.7 9.7 0 004.8 1.2A9.7 9.7 0 0021.7 12 9.7 9.7 0 0012 2.2zm5.7 13.9c-.2.7-1.4 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1a16 16 0 01-1.6-.6c-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4-.1.6.4l.8 2c.1.1.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.5.1.3.6 1 1.3 1.6.9.8 1.7 1.1 2 1.2.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.5-.1l1.9.9c.2.1.4.2.4.3.1 0 .1.5-.1 1.2z";

/** Floating "Chat on WhatsApp" button, fixed to the bottom-right of every page. */
export default function WhatsAppFab({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FMS Africa on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-950 opacity-0 shadow-lg transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition duration-200 group-hover:scale-105 group-hover:bg-[#1ebe5b] group-focus-visible:ring-4 group-focus-visible:ring-[#25D366]/40">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping [animation-duration:2.5s]"
        />
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="relative h-7 w-7"
          fill="currentColor"
        >
          <path d={whatsappIconPath} />
        </svg>
      </span>
    </a>
  );
}

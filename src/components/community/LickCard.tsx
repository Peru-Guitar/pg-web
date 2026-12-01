import { Instagram, Play } from "lucide-react";
import { Lick, instagramProfileUrl } from "@/content/licks";

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("es-PE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/**
 * A community lick on a dark fretboard card, styled after the Instagram covers.
 * The whole card opens the reel; the author handle links to their profile.
 */
export const LickCard = ({ lick }: { lick: Lick }) => (
  <article className="lick-card group relative isolate flex min-h-72 flex-col overflow-hidden rounded-card p-6 text-on-night ring-1 ring-night-line transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand/20 hover:ring-brand/60">
    <div className="lick-fretboard" aria-hidden="true" />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-10 -right-2 -z-10 select-none text-[11rem] font-black leading-none text-white/[0.04]"
    >
      {lick.number}
    </span>

    <div className="flex items-start justify-between gap-4">
      <p className="lick-number text-3xl font-black uppercase tracking-tight">
        Lick #{lick.number}
      </p>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-brand">
        <Play size={18} fill="currentColor" />
      </span>
    </div>

    <h3 className="mt-2 text-2xl font-bold leading-tight">
      <a
        href={lick.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="after:absolute after:inset-0 after:content-['']"
      >
        {lick.title}
      </a>
    </h3>
    <p className="mt-3 text-sm text-on-night-muted">{lick.description}</p>

    <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm">
      {lick.author ? (
        <a
          href={instagramProfileUrl(lick.author)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 flex min-w-0 items-center gap-2 font-semibold hover:text-brand"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-amber-400 text-white">
            <Instagram size={14} />
          </span>
          <span className="truncate">@{lick.author}</span>
        </a>
      ) : (
        <span className="text-on-night-muted">Peru Guitar</span>
      )}
      <span className="shrink-0 text-on-night-muted">{formatDate(lick.date)}</span>
    </div>
  </article>
);

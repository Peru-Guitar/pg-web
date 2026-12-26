import { Hero } from "@/components/layout/Hero";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { changelog } from "@/content/changelog";

export const metadata = pageMetadata({
  title: "Novedades",
  description: "Lo nuevo en cada versión de Peru Guitar.",
  path: "/novedades",
  noindex: true,
});

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const dateParts = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, day: `${day} ${MONTHS[month - 1]}` };
};
const shortDate = (iso: string) => `${dateParts(iso).day} ${dateParts(iso).year}`;
const dateRange = (from: string, to: string) => {
  if (from === to) return shortDate(to);
  const start = dateParts(from).year === dateParts(to).year ? dateParts(from).day : shortDate(from);
  return `${start} – ${shortDate(to)}`;
};

// One block per minor series (0.7.x); only the current one starts open.
export default function ChangelogPage() {
  const series = new Map<string, typeof changelog>();
  for (const entry of changelog) {
    const name = `${entry.version.split(".").slice(0, 2).join(".")}.x`;
    series.set(name, [...(series.get(name) ?? []), entry]);
  }

  return (
    <>
      <Hero
        title="Novedades"
        description={
          <>
            Lo nuevo en cada versión.
          </>
        }
        narrow
      />
      <Container narrow className="py-16">
        <div className="flex flex-col gap-4">
          {[...series].map(([name, entries], i) => (
            <details key={name} open={i === 0} className="group rounded-card border border-line bg-surface">
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-1 p-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="text-brand transition-transform group-open:rotate-90">
                  ▸
                </span>
                <h2 className="font-mono text-lg font-bold">v{name}</h2>
                <span className="text-sm text-ink-muted">
                  {dateRange(entries[entries.length - 1].date, entries[0].date)}
                </span>
                <span className="ml-auto text-sm text-ink-muted">
                  {entries.length === 1 ? "1 versión" : `${entries.length} versiones`}
                </span>
              </summary>

              <ul className="border-t border-line px-5">
                {entries.map(({ version, notes }) => (
                  <li key={version} className="flex gap-4 border-b border-line py-3 last:border-b-0">
                    <span className="w-14 shrink-0 pt-0.5 font-mono text-xs text-brand">{version}</span>
                    <ul className="flex flex-col gap-1">
                      {notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Container>
    </>
  );
}

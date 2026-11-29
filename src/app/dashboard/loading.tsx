// Shown at once after a tap in the cabinet, while the next screen is being prepared on the server.
// Without it the old screen stayed frozen until the new one was ready, which felt like a delay.
// No text, so it needs no translation; the menu and tab bar stay in place around it.
export default function DashboardLoading() {
  const bar = "animate-pulse rounded-lg bg-slate-200/80";
  return (
    <main className="mx-auto max-w-5xl space-y-5 px-4 py-6" aria-busy="true">
      <div className={`${bar} h-8 w-48`} />
      <div className="grid gap-5 lg:grid-cols-2">
        {[0, 1].map((i) => (
          <section key={i} className="h-card space-y-3 p-4 sm:p-5">
            <div className={`${bar} h-5 w-36`} />
            <div className={`${bar} h-16 w-full`} />
            <div className={`${bar} h-16 w-full`} />
          </section>
        ))}
      </div>
      <section className="h-card space-y-3 p-4 sm:p-5">
        <div className={`${bar} h-5 w-28`} />
        <div className={`${bar} h-10 w-full`} />
      </section>
    </main>
  );
}

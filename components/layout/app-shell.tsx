export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-8 py-10 lg:px-12">
      <header className="mb-10 rounded-2xl border border-white/10 bg-panel/70 px-8 py-6 shadow-neon backdrop-blur">
        <p className="text-xs uppercase tracking-[0.25em] text-textSub">AI Learning Console</p>
        <h1 className="mt-2 text-2xl font-semibold text-textMain">AIChan</h1>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-10 border-t border-white/10 pt-6 text-sm text-textSub">
        Built for learning AI development workflows.
      </footer>
    </div>
  );
}

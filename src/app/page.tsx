export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-5 sm:px-8">
        <span className="text-base font-semibold tracking-tight">KlarUI</span>
        <span className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          Design system
        </span>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Next.js + Tailwind CSS
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          A clear, minimal design system.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-zinc-400">
          KlarUI is being built component by component — clean defaults,
          consistent tokens, and interfaces that stay easy to use on every
          screen size.
        </p>

        <div
          aria-hidden="true"
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {["Button", "Input", "Card", "Dialog"].map((name) => (
            <div
              key={name}
              className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="h-2 w-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
              <div className="mt-3 h-2 w-16 rounded-full bg-zinc-100 dark:bg-zinc-800" />
              <p className="mt-6 text-sm font-medium">{name}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-5 pb-8 text-sm text-zinc-500 sm:px-8 dark:text-zinc-500">
        KlarUI — work in progress.
      </footer>
    </div>
  );
}

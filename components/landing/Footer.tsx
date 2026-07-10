export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-100 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
          <span
            className="flex size-6 items-center justify-center rounded-md bg-emerald-600 text-xs text-white"
            aria-hidden="true"
          >
            ♔
          </span>
          Agaran Chess Academy
        </div>
        <p className="text-sm text-gray-500">
          &copy; {year} Agaran Chess Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

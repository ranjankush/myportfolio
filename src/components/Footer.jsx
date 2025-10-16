export default function Footer() {
  return (
    <footer className="mt-10 border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-neutral-600 dark:text-neutral-300 flex items-center justify-center">
        <p>© {new Date().getFullYear()} Ranjan Kumar</p>
      </div>
    </footer>
  );
}

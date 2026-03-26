export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6">
        <p className="text-sm text-[var(--color-text-muted)]">
          TPP Mobile Team &middot; tpp-mobile-agentic-kit v1.2.1
        </p>
        <p className="text-sm text-[var(--color-text-muted)]">
          Internal Documentation
        </p>
      </div>
    </footer>
  );
}

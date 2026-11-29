// Тимчасова сторінка: перший екран перенесемо після токенів і компонентів.
export default function Home() {
  return (
    <main className="flex flex-col gap-4 p-gutter-sm md:p-gutter-md lg:p-gutter-lg">
      <h1 className="font-display text-display">
        Nataliia — UX/UI &amp; Visual Communication Designer
      </h1>
      <p className="max-w-text text-lead text-ink-muted">
        Bringing beauty and purpose together through simplicity.
      </p>
    </main>
  );
}

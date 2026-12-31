/**
 * Перехід між секціями — один багатошаровий асиметричний круглий рельєф із трьох
 * зміщених кіл на різній «глибині»; майже половина виходить за правий край екрана.
 * Нульова висота, `aria-hidden`, клікання крізь нього; `overflow-x-clip` не дає горизонтальної
 * прокрутки. Видно лише третину діаметра, тобто в межах поля сторінки. Лише наявні кольори
 * й тіні (`surface`, `canvas`, `shadow-raised`, `shadow-pressed`).
 */
export function SectionTransition() {
  return (
    <div aria-hidden className="pointer-events-none relative h-0 overflow-x-clip">
      <div data-reveal className="absolute top-0 right-0 aspect-square w-1/6 translate-x-2/3 -translate-y-3/4 md:w-1/10 lg:w-1/8 xl:w-1/5">
        {/* задній шар: найглибший, вдавлений */}
        <div className="absolute inset-0 rounded-full bg-linear-to-br from-canvas to-surface/50 shadow-pressed" />
        {/* середній шар: зсунутий вниз ліворуч, поверхня на світлі */}
        <div className="absolute bottom-0 left-0 aspect-square w-4/5 rounded-full bg-linear-to-br from-surface via-surface to-canvas shadow-raised" />
        {/* передній шар: найменший, найближчий до глядача, світло зверху-ліворуч */}
        <div className="absolute top-1/6 left-0 aspect-square w-1/2 rounded-full bg-linear-to-br from-surface-hover to-surface shadow-raised" />
      </div>
    </div>
  );
}

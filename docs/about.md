# Сторінка «Про мене»

> Етап 2 ДЗ5. Документ і хронологію погоджено 26.12.2026; сторінку реалізовано; Velvet Typography та Champagne Pearl погоджено 26.12.2026.
>
> **Головна ідея:** психологія — фундамент професійного шляху, цифровий дизайн — його візуальна кульмінація.
>
> Шапка й футер — [layout.md](layout.md), головна — [homepage.md](homepage.md).

## 1. Межі

- Адреси: `/fr/about`, `/en/about`, `/uk/about`.
- Шапку й футер дає спільний layout; сторінка їх не додає.
- Етап 2 не змінював головну. На етапі 6 (редакторські правки) тексти цієї сторінки уточнено; обидва описи в `experience` — 16 px (`text-body`).
- Навігація (етап 5): пункт «Про мене» веде на цю сторінку — [layout.md](layout.md).
- Додаткового фото немає.
- Назви роботодавця, центру й компаній та місце центру не публікуємо.

## 2. Структура

| № | `id` | Секція | Зміст |
| --- | --- | --- | --- |
| 01 | `top` | Ім’я | повне ім’я, спеціалізація, відкритість до співпраці |
| 02 | `story` | Біографія | що об’єднує досвід; без переліку етапів і строків |
| 03 | `journey` | Професійний шлях | єдина скульптурна композиція з чотирьох шарів |
| 04 | `experience` | Що я приношу в дизайн | медіація, виробнича сфера |
| 05 | `tools` | Інструменти | Figma, Canva, Adobe Photoshop, Adobe Illustrator, CapCut |
| 06 | `approach` | Підхід | філософія й три принципи |
| 07 | `write` | Заклик | кнопка на `/{lang}/contact` |

Факти не повторюються між секціями: строки й етапи — лише в `journey`, навички з медіації та виробництва — лише в `experience`.

## 3. Тексти

Позначки: ✅ — затверджений раніше текст, ✏️ — нове формулювання на погодженні. У французьких словниках перед `: ; ? !` — нерозривний пробіл.

### 3.1 `top`

| | FR | EN | UK |
| --- | --- | --- | --- |
| Ім’я ✅ | Nataliia Rusanova | Nataliia Rusanova | Наталія Русанова |
| Спеціалізація ✅ | Designer UX/UI & communication visuelle | UX/UI & Visual Communication Designer | Дизайнерка UX/UI та візуальних комунікацій |
| Співпраця ✏️ | Ouverte aux postes à temps plein ou à temps partiel et aux projets freelance | Open to full-time and part-time roles & freelance projects | Відкрита до повної та часткової зайнятості, а також фріланс-проєктів |

Фраза про співпрацю тут ширша, ніж на головній (там без часткової зайнятості).

### 3.2 `story` ✏️

**FR — En quelques mots**

Pour moi, le design commence par la personne. La psychologie est le socle de cette approche : comprendre ce qu’une personne ressent et attend avant de concevoir pour elle.

La communication et la création complètent ce regard. Aujourd’hui, je réunis ces trois dimensions dans le design numérique.

**EN — In brief**

For me, design starts with the person. Psychology is the foundation of this approach: understanding what someone feels and expects before designing for them.

Communication and creativity complete this perspective. Today, I bring all three together in digital design.

**UK — Коротко про мене**

Для мене дизайн починається з людини. Психологія — основа цього підходу: спершу зрозуміти, що людина відчуває й очікує, а вже потім проєктувати для неї.

Комунікація та творчість доповнюють цей погляд. Сьогодні я поєдную всі три напрями в цифровому дизайні.

### 3.3 `journey` ✏️

Заголовок: **Parcours** / **Journey** / **Професійний шлях**

| Шар | FR | EN | UK |
| --- | --- | --- | --- |
| 1. Назва | Psychologue | Psychologist | Психологиня |
| 1. Строк | 2 ans et demi | 2.5 years | 2,5 року |
| 1. Текст | Écouter, observer, comprendre les besoins : cette expérience est le fondement de mon approche du design, centrée sur l’humain. | Listening, observing, understanding needs: this experience underpins my human-centred approach to design. | Слухати, спостерігати, розуміти потреби: цей досвід — основа мого людиноцентричного підходу до дизайну. |
| 2. Назва | Événementiel premium | Premium events | Організація заходів преміального сегмента |
| 2. Строк | 15 ans | 15 years | 15 років |
| 3. Назва | Médiation | Mediation | Медіація |
| 3. Позначка | Aujourd’hui · Suisse | Current role · Switzerland | Сьогодні · Швейцарія |
| 4. Назва | Design numérique | Digital design | Цифровий дизайн |
| 4. Текст | Formée en design UX/UI, je développe mes compétences en UX/UI Engineering et en intelligence artificielle. | Trained in UX/UI Design, I am developing my skills in UX/UI Engineering and artificial intelligence. | Маю підготовку з UX/UI дизайну й розвиваю навички в UX/UI Engineering та штучному інтелекті. |

Порядок шарів (хронологію) погоджено.

### 3.4 `experience`

Заголовок ✏️: **Ce que j’apporte au design** / **What I bring to design** / **Що я приношу в дизайн**

**Médiation / Mediation / Медіація** ✏️

- FR: La communication interculturelle, l’observation des comportements et la création de supports d’information clairs et accessibles dans un environnement multilingue.
- EN: Communicating across cultures, observing behaviour and creating clear, accessible information materials in a multilingual environment.
- UK: Міжкультурна комунікація, спостереження за поведінкою людей і створення зрозумілих та доступних інформаційних матеріалів у багатомовному середовищі.

**Secteur industriel / Industrial sector / Виробнича сфера** ✅ (назва блоку ✏️)

- FR: Mon expérience dans le secteur industriel m’a également permis de développer une approche rigoureuse, une attention particulière aux détails et une bonne compréhension de l’optimisation des processus et du contrôle qualité.
- EN: My experience in the industrial sector also helped me develop a rigorous approach, strong attention to detail and an understanding of process optimisation and quality control.
- UK: Досвід роботи у виробничій сфері також допоміг мені розвинути системний підхід, уважність до деталей, розуміння оптимізації процесів і контролю якості.

### 3.5 `approach`

Заголовок ✏️: **Mon approche** / **My approach** / **Мій підхід**

| | FR | EN | UK |
| --- | --- | --- | --- |
| Філософія ✅ | Allier beauté et sens par la simplicité. | Bringing beauty and purpose together through simplicity. | Поєднувати красу й сенс через простоту. |
| Принцип 1 ✏️ | **Les besoins humains.** Partir des personnes à qui le design s’adresse. | **Human needs.** Starting with the people the design is for. | **Потреби людини.** Починати з тих, для кого створюється дизайн. |
| Принцип 2 ✏️ | **La clarté.** Rendre l’information facile à comprendre. | **Clarity.** Making information easy to understand. | **Зрозумілість.** Робити інформацію легкою для сприйняття. |
| Принцип 3 ✏️ | **L’esthétique.** Soigner la forme au service de l’usage. | **Aesthetics.** Giving function a considered form. | **Естетика.** Надавати функції продуману форму. |

### 3.6 `write` ✏️

| | FR | EN | UK |
| --- | --- | --- | --- |
| Заголовок | Travaillons ensemble | Let’s work together | Попрацюймо разом |
| Кнопка | M’écrire | Write to me | Написати мені |

### 3.7 Метадані ✏️

| | FR | EN | UK |
| --- | --- | --- | --- |
| `title` | À propos de moi — Nataliia Rusanova | About me — Nataliia Rusanova | Про мене — Наталія Русанова |

`description` — те саме, що на головній (спеціалізація й філософія) ✅.

### 3.8 `tools`

Заголовок: **Outils** / **Tools** / **Інструменти**. Назви програм однакові в усіх мовах: Figma, Canva, Adobe Photoshop, Adobe Illustrator, CapCut. Секція стоїть між `experience` і `approach`.

## 4. Візуальна композиція

Sculptural Minimalism + Ice Glass: графіт, матові поверхні, редакційна асиметрія, без чітких контурів і анімацій.

| Секція | Композиція |
| --- | --- |
| `top` | ім’я `text-display` у два рядки зі зсувом; поруч асиметричний багатошаровий круглий рельєф (`aria-hidden`) |
| `story` | вступ `text-heading` на багатошаровій матовій плиті (`rounded-slab`, `shadow-slab`, зерно) |
| `journey` | одна скульптурна форма з чотирьох шарів, що перекривають один одного: психологія — широка масивна основа; цифровий дизайн — кульмінація: найбільший заголовок, перламутрова поверхня, від `md` — коло |
| `experience` | дві редакційні колонки різної ширини, без карток |
| `tools` | п’ять назв рядками з тонкою лінією зверху, без логотипів і карток: 2 колонки, від `md` — 3 |
| `approach` | крупна філософія, принципи — зміщеними рядками |
| `write` | заголовок і кнопка «Ice Glass» (`IceGlassCta`, без змін), круглий рельєф ліворуч |

**Заголовки — Soft Velvet Embossing** (погоджено): Cormorant, молочно-білі літери з округлою матовою поверхнею, без бічних шарів і ореолу; SVG-фільтри `text-velvet-*` підібрані під розмір. З етапу 6 ДЗ5 (27.12.2026) так само оформлені заголовки трьох секцій головної; перший екран без змін.

**Фінальний шар шляху — Champagne Pearl** (погоджено): `surface-pearl`, `#E6DED6 → #CDC3BE → #A5A0A5 → #5B5D64 → #292A2E`; темний текст лише на світлій частині, без блакиті та сяйва. Текст по центру круга з широкими боковими полями; на телефоні нижнє поле більше, щоб текст не заходив на графіт.

**Дизайн-система:** обидва ефекти показані в Storybook, Foundations/Tokens.

**Тональність шарів.** Виразна різниця між сусідніми шарами; об’єм дають тон і тінь, а не обводки. Лише наявні кольори.

## 5. Адаптивність

Mobile First: база, `md:`, `lg:`, `xl:`. Поля, ширина й відстані між секціями — лише в `page.tsx`.

| Ширина | Поведінка |
| --- | --- |
| 375 | Один стовпчик. Угорі місце під рядок шапки. Шари шляху йдуть зверху вниз, перекриваючись, зі зсувом то ліворуч, то праворуч; плита з меншими зсувами |
| 768 | Перший екран (не нижчий за `min-h-screen-min` і висоту вікна) на всю ширину, угорі місце під шапку. Нижче — один стовпчик; шлях зі сходинками |
| 1024 | Біографія: заголовок ліворуч, плита праворуч. Шлях — діагональна композиція на всю ширину. Досвід — дві колонки |
| 1440 | Те саме, більше повітря; не ширше за `max-w-content`; перевіряємо також 1280 |

## 6. Доступність і реалізація

- Один `h1` (ім’я), далі `h2` секцій; `journey` — нумерований список, порядок читання збігається з порядком шарів.
- Текст на кожному шарі — не менше 4,5:1; декор — `aria-hidden`; горизонтальної прокрутки немає.
- Тексти — новий блок `aboutPage` у словниках fr, en, uk. Блок `about` головної не змінюється.
- Маршрут — `src/app/[lang]/about/page.tsx`, секції — `about/_sections/`; фільтри заголовків — `src/foundations/VelvetFilters.tsx`.

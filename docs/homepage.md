# Головна сторінка: структура для ДЗ4

> Затверджено 06.12.2026: структура, тексти (T1–T4 з уточненнями) і порядок робіт. Реалізація йде по сесіях (розділ 10). Загальний план сайту — [plan.md](plan.md), правила проєкту — `CLAUDE.md`.

## 1. Призначення і межі

Доповнюємо головну секціями, контактною формою і футером. **Редизайну немає.**

| Зберігаємо без змін | Примітка |
| --- | --- |
| Перший екран: композиція, палітра, шрифти, розташування | Дозволено лише: тег `main` → `section`, CTA-кнопка (сесія 9), пункти меню |
| Дизайн-система і всі токени `@theme` | Нових токенів немає; `xl:` — стандартний Tailwind (від 1280 px) |
| Три мови: fr, en, uk | Усі тексти — у `src/i18n/dictionaries` |
| `WorkCard` | Лишається в системі; картки робіт і сторінки кейсів — на наступних заняттях |
| Правила дозволів `.claude/settings.json` | Не змінюємо; кожен push — лише після «так» |

Конфіденційність: назву роботодавця й центру та їхнє місце не пишемо (публічно лише «Centre d’accueil»). Країну («Suisse») у тексті About дозволено. Назви компаній, де Nataliia працювала, на головній не публікуємо. Оригінальні матеріали кейса — тільки після окремого погодження. Файли `.env*` не відкриваємо; ключі лише в змінних середовища.

## 2. Карта сторінки (зверху вниз)

| № | Секція | `id` | Файл | Історія Storybook |
| --- | --- | --- | --- | --- |
| 1 | Navigation | `navigation` (на обгортці в першому екрані; компонент `Navigation` без змін) | `src/components/Navigation/Navigation.tsx` | Є |
| 2 | Перший екран + CTA | `top` | `src/app/[lang]/_first-screen/FirstScreen.tsx` | Ні |
| 3 | Mes compétences | `expertise` | `src/components/sections/ExpertiseSection.tsx` | Ні |
| 4 | À propos de moi | `about` | `src/components/sections/AboutSection.tsx` | Ні |
| 5 | Contact | `contact` | `src/components/sections/ContactSection.tsx` | Ні |
| 6 | Footer | `footer` | `src/components/sections/Footer.tsx` | Ні |

Секції не потребують історій. Нові або змінені компоненти дизайн-системи (`Button` з `href`, `Field`, `Input`, `Textarea`) потребують історії й docs.

## 3. Правила розкладки (Mobile First)

Базові класи — для 375 px; далі лише `md:`, `lg:`, `xl:`. Класи `sm:` і `2xl:` не використовуємо.

| Ширина | Клас | Значення |
| --- | --- | --- |
| 375 px | база | телефон |
| 768 px | `md:` | планшет, 48rem |
| 1024 px | `lg:` | комп’ютер, 64rem |
| 1440 px | `xl:` | стандарт Tailwind від 1280 px; окремого токена немає. Перевіряємо 1280 і 1440 |

**Токени ширини та відстаней — лише на рівні сторінки** (обгортки в `src/app/[lang]/page.tsx`); секції їх не містять.

| Що | Телефон | Планшет | Комп’ютер |
| --- | --- | --- | --- |
| Поля сторінки | `gutter-sm` | `gutter-md` | `gutter-lg` |
| Відстань між секціями | `section-sm` | `section-md` | `section-lg` |
| Ширина контенту | `max-w-content` по центру | те саме | те саме |

Усередині секцій: кроки відступів 2, 3, 4, 6, 8; токени сітки `grid-sm`, `grid-lg`, `grid-xl` (3 rem, редакційні сітки від `lg`) дозволені; `max-w-text` для колонки тексту; компоненти системи. Без hex і rgb, без значень у квадратних дужках, без стандартних палітр.

Каркас сторінки (сесія 2): один `main` на всю сторінку; у першому екрані `main` стає `section id="top"` з тим самим `aria-label` (вигляд не змінюється); кожна нова секція загорнута сторінковою обгорткою з таблиці вище.

## 4. Опис секцій

Розкладка нижче — вихідна пропозиція; остаточно її підтверджують скриншоти на 375, 768, 1024, 1280 і 1440 px у сесії секції.

### 4.1 Navigation — `id="navigation"`

Зміст: пункти меню (розділ 5), кнопка меню на вузькому екрані. Компонент не змінюємо: змінюється лише список пунктів. Поки пунктів немає, `Navigation` не показується.

| Ширина | Поведінка |
| --- | --- |
| 375 | Кнопка «Menu» і відкрите меню поверх контенту (закривається Escape); перемикач мов поруч |
| 768 | Стовпчик пунктів на тонкій лінії праворуч; під ним швидкі контакти |
| 1024 | Те саме; великий розмір тексту пунктів (`lg`) |
| 1440 | Те саме; поля `gutter-lg`, композиція не масштабується |

### 4.2 Перший екран і CTA — `id="top"`

Зміст: затверджений перший екран. CTA — кнопка `Button` (`primary`) з текстом «Me contacter» / «Get in Touch» / «Зв’язатися», веде на `#contact`. Додається окремою сесією (9) після появи `#contact`; місце обирається за двома варіантами на скриншотах до коміту.

| Ширина | Поведінка |
| --- | --- |
| 375 | Один стовпчик, як зараз; CTA в потоці, місце — за скриншотами |
| 768 | Композиція на висоту екрана, як зараз; CTA не накладається на меню |
| 1024 | Те саме |
| 1440 | Те саме; CTA на тому самому місці |

### 4.3 Mes compétences — `id="expertise"`

Зміст: заголовок і три компетенції (розділ 8.2): назва та опис. Компоненти: звичайна розмітка на токенах (заголовок `font-display`, назви `text-heading`/`text-lead`, опис `text-body`); нових компонентів немає.

| Ширина | Поведінка |
| --- | --- |
| 375 | Один стовпчик, компетенції одна під одною |
| 768 | Один стовпчик у колонці `max-w-text` |
| 1024 | Три колонки (проміжок `grid-xl`), над кожною тонка лінія і номер 01–03; описи вирівняні за висотою |
| 1440 | Три колонки; контейнер не ширший за `max-w-content` |

### 4.4 À propos de moi — `id="about"`

Зміст: заголовок і три абзаци (розділ 8.3): шлях, навчання, виробничий досвід. Фото не додаємо.

| Ширина | Поведінка |
| --- | --- |
| 375 | Одна колонка тексту |
| 768 | Колонка `max-w-text` |
| 1024 | Заголовок ліворуч, текст праворуч у колонці `max-w-text` |
| 1440 | Те саме; контейнер не ширший за `max-w-content` |

### 4.5 Contact — `id="contact"`

Зміст: заголовок, строк відповіді, форма (розділ 6). Компоненти: `Field`, `Input`, `Textarea`, `Button`. Швидкі контакти лишаються лише на першому екрані.

| Ширина | Поведінка |
| --- | --- |
| 375 | Один стовпчик: заголовок, пояснення, форма; кнопка в потоці |
| 768 | Колонка `max-w-text` |
| 1024 | Дві колонки: заголовок і строк відповіді ліворуч, форма праворуч |
| 1440 | Те саме; контейнер не ширший за `max-w-content` |

### 4.6 Footer — `id="footer"`

Зміст: «© {рік} Nataliia Rusanova» (UK: «Наталія Русанова»), перемикач мов, посилання «наверх» на `#top` із векторною стрілкою. Мінімалістичний; без інших текстів.

| Ширина | Поведінка |
| --- | --- |
| 375 | Елементи стопкою: ім’я і рік, мови, «наверх» |
| 768 | В один рядок: ім’я і рік ліворуч, мови й «наверх» праворуч |
| 1024 | Те саме |
| 1440 | Те саме; контейнер не ширший за `max-w-content` |

Технічно: перемикач мов зараз лежить у `_first-screen/`; для футера його виносимо в спільне місце, а двом екземплярам задаємо різні підписи для диктора. Рік у серверному компоненті з `cacheComponents` може зламати збірку: спосіб обираємо за документацією Next.js 16 у `node_modules/next/dist/docs/`.

## 5. Меню та якорі

| Пункт | FR | EN | UK | Ціль | Коли з’являється |
| --- | --- | --- | --- | --- | --- |
| Компетенції | Mes compétences | My skills | Мої компетенції | `#expertise` | Коміт секції `expertise` |
| Про мене | À propos de moi | About me | Про мене | `#about` | Коміт секції `about` |
| Контакт | Contact | Contact | Контакти | `#contact` | Коміт секції `contact` (без push) |
| Роботи | — | — | — | — | Приховано, поки немає кейсів; ключ `nav.work` лишається в словниках |

Правила:

- Пункт меню додається в тому самому коміті, що й секція з цим `id`. У опублікованих проміжних версіях неробочих якорів немає: пункти тимчасово приховуємо.
- Швидкі контакти на першому екрані тимчасово приховані, поки немає справжніх адрес: вони не ведуть на неіснуючий `#contact`. Їх повертають із справжніми адресами до публікації форми (прапорець `showQuickContacts` у `FirstScreen.tsx`).
- Перемикач мов зберігає вибір у cookie `lang`, як зараз.

## 6. Контактна форма

### 6.1 Поля та перевірка

| Поле | Правило |
| --- | --- |
| Ім’я | Обов’язкове |
| Email | Обов’язкове, коректний формат |
| Повідомлення | Обов’язкове, не більше 1000 символів |
| Honeypot | Прихований; має лишатися порожнім |

Додаткових мінімумів довжини немає. Перевірка запускається лише після натискання кнопки. Ті самі правила діють на сервері.

### 6.2 Поведінка

| Стан | Що бачить людина |
| --- | --- |
| Початковий | Три поля, підказка про ліміт під повідомленням, «Усі поля обов’язкові», кнопка |
| Підказка про ліміт | Показується, поки у полі повідомлення немає помилки; при помилці замість неї текст помилки |
| Помилки | Зведення над формою (фокус переходить на нього, кожен рядок веде до свого поля) і ті самі тексти біля полів зі значком; у полів `aria-invalid` і `aria-describedby` |
| Збереження даних | Введене зберігається при помилці |
| Відправлення | Кнопка `disabled` і змінює напис («Envoi en cours…»); повторна заявка неможлива. Додаткового пояснення під кнопкою немає |
| Успіх / збій | Область `aria-live`, фокус на повідомленні |

Технічно: `Button` вимагає `disabledReason`, коли передано `disabled`. Для стану відправлення передаємо порожній рядок: пояснення не показується, API компонента не змінюємо.

### 6.3 Honeypot

Контейнер поля прихований від диктора (`aria-hidden="true"`), поле `tabIndex={-1}`, `autoComplete="off"`, візуально винесено за екран. Підпис («Не заповнюйте це поле», розділ 8.5) є в розмітці. Якщо поле заповнене, дія відповідає як на успіх і нічого не надсилає.

### 6.4 Етапи

| Етап | Що робимо | Публікація |
| --- | --- | --- |
| 1. Заглушка | Форма, Server Action з перевіркою та honeypot, нейтральне повідомлення «Version de test…». Без нових пакетів і без відправлення | **Без push** |
| 2. Resend | Пакет `resend` (після окремого дозволу), відправлення з тестового відправника Resend, повідомлення заглушки прибираємо, локальний тест | **Без push** |
| 3. Випуск | Ключ у Vercel, push, production deploy, тестова заявка з живого сайту | Push лише після «так» |

### 6.5 Змінні середовища

| Змінна | Призначення |
| --- | --- |
| `RESEND_API_KEY` | Ключ Resend; вносить Nataliia сама (локально й у Vercel) |
| `CONTACT_TO_EMAIL` | Куди приходять листи; адресу надасть Nataliia до публікації форми |
| `CONTACT_FROM_EMAIL` | Тестовий відправник Resend |

### 6.6 Умови публікації форми

- Швидкі контакти повернуто на перший екран зі справжніми адресами (замість `#contact`): текст про збій відсилає саме до пошти.
- У Vercel додано змінні (Production, і Preview, якщо перевіряємо там).
- Тестова заявка з живого сайту дійшла.

## 7. Компоненти системи

| Компонент | Зміна | Історія й docs |
| --- | --- | --- |
| `Button` | Необов’язковий `href`: посилання з тим самим виглядом | Оновити контрол і docs |
| `Field` | Новий: підпис, підказка, помилка зі значком | Нова історія й docs |
| `Input`, `Textarea` | Нові: hover, focus-visible, disabled, error | Нові історії й docs |

Інші нові або змінені компоненти — лише за погодженням.

## 8. Тексти (затверджено 06.12.2026)

Апостроф — ’ (U+2019). У французьких текстах перед `: ; ? !` і в «1 000» — нерозривний пробіл.

### 8.1 Заголовки, CTA, футер

| Елемент | FR | EN | UK |
| --- | --- | --- | --- |
| Заголовок і пункт меню: компетенції | Mes compétences | My skills | Мої компетенції |
| Заголовок і пункт меню: About | À propos de moi | About me | Про мене |
| Заголовок і пункт меню: Contact | Contact | Contact | Контакти |
| CTA | Me contacter | Get in Touch | Зв’язатися |
| Футер: ім’я і рік | © {рік} Nataliia Rusanova | © {рік} Nataliia Rusanova | © {рік} Наталія Русанова |
| Футер: підпис перемикача мов | Langue du site | Site language | Мова сайту |
| Футер: посилання вгору | Retour en haut | Back to top | Нагору |

### 8.2 Компетенції

**FR**

- **UX/UI Design.** Conception d’interfaces intuitives, centrées sur les besoins des utilisateurs, du parcours utilisateur au prototype interactif.
- **Communication visuelle.** Création de supports visuels, d’identités graphiques et de contenus numériques cohérents et adaptés à leur public.
- **Design & intelligence artificielle.** Exploration des outils d’intelligence artificielle pour enrichir le processus créatif, le prototypage et la conception numérique.

**EN**

- **UX/UI Design.** Designing intuitive interfaces centred on user needs, from user journeys to interactive prototypes.
- **Visual Communication.** Creating visual materials, graphic identities and digital content tailored to their audience.
- **Design & Artificial Intelligence.** Exploring AI tools to enhance creative workflows, prototyping and digital design.

**UK**

- **UX/UI дизайн.** Проєктування інтуїтивних інтерфейсів з урахуванням потреб користувачів — від користувацьких сценаріїв до інтерактивних прототипів.
- **Візуальна комунікація.** Створення візуальних матеріалів, графічної айдентики та цифрового контенту відповідно до потреб аудиторії.
- **Дизайн та штучний інтелект.** Дослідження можливостей штучного інтелекту для творчих процесів, прототипування та цифрового дизайну.

### 8.3 À propos de moi

**FR**

Mon parcours relie la psychologie, la communication et la création. Après quinze années dans l’événementiel, puis une expérience dans la médiation en Suisse, j’ai choisi de me consacrer au design numérique.

Formée au UX/UI Design, je développe aujourd’hui mes compétences en UX/UI Engineering et en intelligence artificielle. J’aborde le design avec une attention particulière aux besoins humains, à la clarté et à l’esthétique.

Mon expérience dans le secteur industriel m’a également permis de développer une approche rigoureuse, une attention particulière aux détails et une sensibilité à l’optimisation des processus et au contrôle qualité.

**EN**

My professional journey brings together psychology, communication and creativity. After fifteen years in event management, followed by experience in mediation in Switzerland, I chose to pursue digital design.

With training in UX/UI Design, I am currently developing my skills in UX/UI Engineering and artificial intelligence. My approach to design focuses on human needs, clarity and aesthetics.

My experience in the industrial sector also helped me develop a rigorous approach, strong attention to detail and an understanding of process optimisation and quality control.

**UK**

Мій професійний шлях поєднує психологію, комунікацію та творчість. Після п’ятнадцяти років роботи в організації заходів і досвіду медіації у Швейцарії я обрала напрям цифрового дизайну.

Маючи підготовку з UX/UI дизайну, сьогодні я розвиваю свої навички в UX/UI Engineering та штучному інтелекті. У дизайні приділяю особливу увагу потребам людини, зрозумілості та естетиці.

Досвід роботи у виробничій сфері також допоміг мені розвинути системний підхід, уважність до деталей, розуміння оптимізації процесів і контролю якості.

### 8.4 Контактна форма

| Елемент | FR | EN | UK |
| --- | --- | --- | --- |
| Строк відповіді | Je vous répondrai dans un délai de deux jours ouvrés. | I will reply within two working days. | Я відповім протягом двох робочих днів. |
| Позначка обов’язковості | Tous les champs sont obligatoires. | All fields are required. | Усі поля обов’язкові. |
| Поле 1 | Nom | Name | Ім’я |
| Поле 2 | E-mail | Email | Email |
| Поле 3 | Message | Message | Повідомлення |
| Підказка про ліміт | 1 000 caractères maximum. | Maximum 1,000 characters. | Максимум 1000 символів. |
| Кнопка | Envoyer le message | Send message | Надіслати повідомлення |
| Відправлення (напис на кнопці) | Envoi en cours… | Sending… | Надсилання… |
| Зведення помилок: заголовок | Corrigez les erreurs suivantes : | Correct the following errors: | Виправте такі помилки: |
| Приставка помилки для диктора | Erreur : | Error: | Помилка: |
| Помилка: порожнє ім’я | Indiquez votre nom. | Enter your name. | Вкажіть ваше ім’я. |
| Помилка: порожній email | Indiquez votre adresse e-mail. | Enter your email address. | Вкажіть вашу адресу електронної пошти. |
| Помилка: неправильний email | Saisissez une adresse e-mail valide, par exemple nom@example.com. | Enter a valid email address, for example name@example.com. | Введіть коректну адресу електронної пошти, наприклад name@example.com. |
| Помилка: порожнє повідомлення | Écrivez votre message. | Write your message. | Напишіть ваше повідомлення. |
| Помилка: понад 1000 символів | Votre message dépasse 1 000 caractères. Raccourcissez-le. | Your message is longer than 1,000 characters. Shorten it. | Ваше повідомлення довше за 1000 символів. Скоротіть його. |
| Успіх | Merci ! Votre message a bien été envoyé. Je vous répondrai dans un délai de deux jours ouvrés. | Thank you! Your message has been sent. I will reply within two working days. | Дякую! Ваше повідомлення надіслано. Я відповім протягом двох робочих днів. |
| Збій з альтернативою | Votre message n’a pas pu être envoyé. Réessayez dans un instant ou contactez-moi par e-mail. | Your message could not be sent. Try again in a moment or contact me by email. | Не вдалося надіслати повідомлення. Спробуйте ще раз за мить або напишіть мені на електронну пошту. |
| Заглушка (лише етап 1) | Version de test : vos données ont été vérifiées, mais le message n’a pas été envoyé. | Test version: your details were checked, but the message has not been sent. | Тестова версія: ваші дані перевірено, але повідомлення не надіслано. |

### 8.5 Honeypot

| Елемент | FR | EN | UK |
| --- | --- | --- | --- |
| Прихований підпис | Ne remplissez pas ce champ | Do not fill in this field | Не заповнюйте це поле |

### 8.6 Структура словників (пропозиція)

Англійський файл — база. Нові блоки: `expertise` (заголовок, список «назва + опис»), `about` (заголовок, три абзаци), `contact` (заголовок, строк відповіді, поля, підказка, honeypot, кнопка, стани, помилки, успіх, збій, заглушка), `footer` (ім’я, підпис мов, «наверх»), `cta` (напис). У `nav` додаються `expertise` і зміни `contact`; `nav.work` лишається без використання.

## 9. Безпека

- `.claude/settings.json`: сім правил `ask` (production-команди Vercel і `git push *`) і `deny` для `Read(./.env*)` не змінюємо.
- `.env*` в `.gitignore`; у Git їх немає. Ключ Resend ніколи не потрапляє в код, коміти, чат і Storybook.
- Сервер перевіряє все, що перевірено в браузері. Honeypot діє вже на етапі 1.
- Дані форми не пишуться в журнал.
- Не використовуємо `--force` і не переписуємо історію.

## 10. Порядок сесій і публікації

Одна секція — одна сесія — один коміт. Кожен push — лише після «так» на конкретний push.

| № | Сесія | Коміт | Push |
| --- | --- | --- | --- |
| 1 | Цей документ, `CLAUDE.md`, уточнення в `plan.md` | Так | Ні |
| 2 | Каркас: один `main`, сторінкові обгортки, ключі словників; `Navigation` без пунктів прихований | Так | Так |
| 3 | Mes compétences + пункт меню | Так | Так |
| 4 | À propos de moi + пункт меню | Так | Так |
| 5 | Footer | Так | Так |
| 6 | `Button` з `href`: історія й docs | Так | Ні |
| 7 | `Field`, `Input`, `Textarea`: історії й docs | Так | Ні |
| 8 | Contact, етап 1 (форма-заглушка) + пункт меню | Так | Ні |
| 9 | CTA першого екрана (варіанти місця — на скриншотах до коміту) | Так | Ні |
| 10 | Contact, етап 2: Resend і локальний тест | Так | Ні |
| 11 | Перевірка адаптивності на 375, 768, 1024, 1280, 1440 | Так | Ні |
| 12 | Ключ у Vercel, фінальний push, production deploy, тестова заявка з живого сайту | — | Так, після «так» |

Секції 3 і 4 можна міняти місцями; секція 5 — до сесії 7.

## 11. Перевірка готовності

У кожній сесії перед комітом:

- `npm run lint`, перевірка типів `tsc --noEmit`, `npm run build` без помилок.
- Ширини 375, 768, 1024, 1280 і 1440 px: перевірити фактичну ширину вікна, без горизонтальної прокрутки.
- У нових файлах немає `sm:` і `2xl:`; токени ширини й відступів секцій лише в `page.tsx`.
- Немає hex, rgb і значень у квадратних дужках; нових токенів немає.
- Усі тексти в словниках fr, en, uk; три мови перевірено.
- Кожне нове зображення — `next/image` зі змістовним `alt`.
- Меню не має пунктів без секції.
- `git status` без `.env*`, `.vercel/`, оригінального плану й `.claude/settings.local.json`.
- Для компонентів системи: історія й docs оновлені, панель Accessibility без нових порушень.
- Форма: порожні поля, неправильний email, понад 1000 символів, заповнений honeypot, відправлення, клавіатура, скринридер, три мови.

## 12. Відкриті пункти

| № | Що | Коли потрібно |
| --- | --- | --- |
| В-1 | Справжня адреса електронної пошти для швидких контактів і тексту про збій | До публікації форми (сесія 12) |
| В-2 | Адреса отримувача листів (`CONTACT_TO_EMAIL`) | Сесія 10 |
| В-3 | Дозвіл на встановлення пакета `resend` | Сесія 10 |
| В-4 | Вибір місця CTA з двох варіантів | Сесія 9 |
| В-5 | Контактні дані WhatsApp (швидкі контакти приховані, доки немає адрес) | До публікації форми |

---
version: 0.1
name: Ainur Beisenova — Portfolio
description: >
  Тихий швейцарский моноширинный портфолио-сайт. Одна гарнитура (Geist Mono),
  два основных кегля (мелкая шкала — только в окне «The mark»), тёплый светло-серый фон, тонкие линейки вместо карточек,
  сетка из 5 колонок. Иерархия — весом и цветом, не размером.
source:
  figma_file: 6IfQHuGEAsZcYllO6q4v9S
  home: "71:818 — Wireframe 3 — clean (5 cols · type scale)"
  type_scale: "53:444 — Type scale & spacing (Page 1)"
  cases:
    askbefore:  "178:7673 — новый диз"
    courier:    "246:15015 — App Diplom"
    memorisely: "318:385 — Memorisely · AI Design System"

colors:
  bg:            "#edede9"   # фон страницы
  text:          "#151515"   # основной текст, сильные линейки
  muted:         "#8a8a85"   # подписи, лейблы, вторичный текст
  rule:          "#151515"   # линейки между секциями
  rule-soft:     "#c8c8c3"   # линейки внутри блоков (мета-таблица, TOC)
  placeholder:   "#d9d9d6"   # плашка-заглушка обложки кейса
  media-dark:    "#2a2a28"   # плашка-заглушка фото в About
  accent:        "#f0643c"   # «View case →», активный пункт TOC
  surface:       "#ffffff"   # карточка окна «The mark», кнопка закрытия
  control:       "#e4e4df"   # фон кнопки «+» под символом-листом
  muted-on-dark: "#bfbfb8"   # подпись на тёмной подложке в окне «The mark»
  scrim:         "rgba(20, 20, 20, 0.55)"   # затемнение под окном «The mark»
  cover-rest:    "#282828"   # фон видео-обложек в покое
  surface-hover: "#f3f3f0"   # строка выпадающей панели шапки под курсором
  surface-sunken: "#e2e2de"  # плашки с цифрами на странице кейса
  accent-active: "#b83a0a"   # активный пункт оглавления, «View case →» и ссылки на странице кейса

shadows:
  panel: "0 0 0 1px rgba(0,0,0,.04), 0 2px 6px rgba(0,0,0,.04), 0 18px 40px -12px rgba(0,0,0,.14)"   # только выпадающие панели шапки

typography:
  family: "Geist Mono"
  h1:             { size: 18px, weight: 500, line-height: 1.4 }
  h1-regular:     { size: 18px, weight: 400, line-height: 1.4 }
  h1-semibold:    { size: 18px, weight: 600, line-height: 1.4 }
  h2:             { size: 16px, weight: 500, line-height: 1.4 }
  h2-bold:        { size: 16px, weight: 700, line-height: 1.4 }
  body:           { size: 16px, weight: 400, line-height: 1.45 }
  body-medium:    { size: 16px, weight: 500, line-height: 1.45 }
  body-bold:      { size: 16px, weight: 700, line-height: 1.45 }
  caption:        { size: 16px, weight: 400, line-height: 1.4 }
  caption-medium: { size: 16px, weight: 500, line-height: 1.4 }
  caption-bold:   { size: 16px, weight: 700, line-height: 1.4 }
  link:           { size: 16px, weight: 700, line-height: 1.4 }
  # мелкая шкала — только окно «The mark»
  title:          { size: 24px, weight: 600, line-height: 1.15, letter-spacing: -0.02em }
  small:          { size: 13px, weight: 400, line-height: 1.55 }
  label-small:    { size: 12px, weight: 500, line-height: 1.2 }
  micro:          { size: 11px, weight: 400, line-height: 1.2 }
  # шкала страницы кейса
  display:        { size: 24px, weight: 600, line-height: 1.4 }
  stat:           { size: 40px, weight: 500, line-height: 1.4 }
  label:          { size: 12px, weight: 400, line-height: 1.4, letter-spacing: 0.04em }

rounded:
  none: 0
  pill: 24px   # кнопки «+» / «×», карточка окна «The mark»

spacing:
  "1": 8px     # лейбл → значение
  "2": 16px    # поля страницы, гаттеры
  "3": 24px    # между элементами
  "4": 32px    # линейка секции → заголовок
  "6": 48px    # заголовок → контент
  "12": 96px   # между всеми блоками (кейсы, секции)

layout:
  frame: 1440px
  columns: 5
  margin: "{spacing.2}"
  gutter: "{spacing.2}"
  column: 268.8px   # при ширине 1440
  case-columns: "351fr 321fr 704fr"   # оглавление / метка раздела / текст, --case-columns
  header-height: 88px
  breakpoint: "mobile ≤ 767px, desktop ≥ 768px"

components:
  header:        { position: "sticky, top 0", background: "{colors.bg}", text: "{typography.caption}", color: "{colors.text}", border-bottom: "1px {colors.rule-soft}", height: "{layout.header-height}", item-hover: "{colors.control}, радиус 4" }
  dropdown:      { background: "{colors.surface}", radius: 4px, shadow: "{shadows.panel}", row-hover: "{colors.surface-hover}", projects-width: 600px, contact-width: 260px, thumb: "120 × 74, кадр покоя обложки" }
  toast:         { background: "{colors.text}", color: "{colors.bg}", radius: "{rounded.pill}", position: "fixed, снизу по центру" }
  intro-name:    { text: "{typography.h1}", color: "{colors.text}" }
  intro-role:    { text: "{typography.h1}", color: "{colors.muted}" }
  intro-lead:    { text: "{typography.h1}", color: "{colors.text}" }
  section-title: { number: "{typography.h1-semibold}, [NN]", label: "{typography.h1-semibold}", gap: 12px }
  meta-label:    { text: "{typography.caption-bold}", color: "{colors.muted}" }
  case-meta-row: { label: "{typography.caption-medium} {colors.muted}", value: "{typography.body} {colors.text}", divider: "1px {colors.rule-soft}" }
  case-meta:     { columns: 4, label: "{typography.label} {colors.muted}", value: "{typography.body}", border-top: "1px {colors.rule}" }
  case-stats:    { columns: 4, background: "{colors.surface-sunken}", min-height: 176px, label: "{typography.label} {colors.muted}", number: "{typography.stat}" }
  chapter:       { label: "{typography.label}, «[ NAME ]»", title: "{typography.h1}", text: "{typography.body}", border-top: "1px {colors.rule}", gap: "{spacing.12}" }
  next-case:     { label: "{typography.label} {colors.muted}", title: "{typography.body-medium}", link: "{typography.body-medium} {colors.accent-active}", border-y: "1px {colors.rule}" }
  case-link:     { text: "{typography.link}", color: "{colors.accent}", border-y: "1px {colors.rule}" }
  case-cover:    { background: "{colors.placeholder}", radius: "{rounded.none}", video: "в покое grayscale, при наведении цвет и воспроизведение" }
  principles:    { row-divider: "1px {colors.rule-soft}" }
  quote:         { text: "{typography.body}", color: "{colors.muted}", author: "{typography.caption-bold}" }
  mark-toggle:   { size: "56 × 36", radius: "{rounded.pill}", background: "{colors.control}", border: "0.5px {colors.rule}", icon: "плюс 14 × 1.4" }
  mark-story:    { width: 480px, radius: "{rounded.pill}", background: "{colors.surface}", backdrop: "{colors.scrim}", eyebrow: "{typography.label-small} {colors.muted}", title: "{typography.title}", text: "{typography.small}" }
  toc:           { title: "{typography.body-bold} {colors.muted}, «Context»", item: "{typography.body} {colors.muted}", item-active: "{typography.body-medium} {colors.accent-active}", line: "1px {colors.rule-soft}", marker: "3px {colors.accent-active}" }
  footer:        { text: "{typography.caption}", border-top: "1px {colors.rule}" }
---

# DESIGN.md

Source of truth в коде — `css/tokens.css`, `css/typography.css`, `css/main.css`. Этот файл описывает намерение дизайна. Если код и документ разошлись, верить коду и спросить, обновлять ли документ.

## Overview

Портфолио продуктового дизайнера в MedTech. Настроение спокойное, документальное, «как техническая спецификация»: моноширинный шрифт, линейки, табличные пары «лейбл — значение», много воздуха. Никаких декоративных приёмов: дизайн держится на сетке и ритме.

Главная — одна длинная страница: шапка → интро → (01) Selected work (три кейса) → (02) About me → (03) How I work → (04) Kind words → футер.

Страница кейса — один шаблон на три кейса (Courier, Memorisely, AskBefore): заголовок, мета-строка, «[ ABOUT ]», обложка на всю ширину, плашки с цифрами, затем разделы «[ NAME ]» с картинками и подписями `NN · …`; слева липкое оглавление «Context». Внизу «Next case» — кейсы идут по кругу Courier → Memorisely → AskBefore → Courier.

## Colors

Палитра почти монохромная, тёплая.

- `--color-bg` `#edede9` — фон всего сайта. Не белый.
- `--color-text` `#151515` — текст и сильные линейки между секциями.
- `--color-muted` `#8a8a85` — лейблы, подписи, вторичный текст, неактивные пункты TOC. Иерархия строится в основном этим цветом.
- `--color-rule-soft` `#c8c8c3` — тонкие линейки внутри блока (строки мета-таблицы кейса, таблица принципов, вертикаль TOC).
- `--color-placeholder` `#d9d9d6`, `--color-media-dark` `#2a2a28` — временные плашки вместо изображений. Уйдут, когда появятся реальные картинки.
- `--color-accent` `#f0643c` — акцент главной: ссылка «View case →», фокус-рамки.
- `--color-accent-active` `#b83a0a` — тёмный акцент страницы кейса (так в макете): активный пункт оглавления, «View case →» в Next case, ссылки на сертификат и живую документацию.
- `--color-surface-sunken` `#e2e2de` — плашки с цифрами на странице кейса.
- `--color-surface` `#ffffff`, `--color-control` `#e4e4df`, `--color-muted-on-dark` `#bfbfb8`, `--color-scrim` `rgba(20, 20, 20, 0.55)` — только для кнопки «+» и окна «The mark» в Kind words. Белый в остальном сайте не используется.

Логотип и символ-лист в SVG нарисованы цветом `#1c1c1a` прямо в файле — это ассет, не токен.

## Typography

Одна гарнитура — **Geist Mono**, локально (`assets/fonts/GeistMono[wght].woff2`, вариативный).

Правило макета: **только два кегля** — 18 для H1, 16 для всего остального. Иерархия = вес (Regular 400 / Medium 500 / Bold 700) + цвет (`muted`). Исключения — окно «The mark» (мелкая шкала ниже) и страница кейса: заголовок 24, цифры 40, метки разделов 12. В Figma его заголовок набран Host Grotesk; на сайте осознанно оставлен Geist Mono.

| Класс | Кегль / интерлиньяж | Вес | Где |
|---|---|---|---|
| `text-h1` | 18 / 1.4 | 500 | имя, роль, лид в интро, название кейса |
| `text-h1-regular` | 18 / 1.4 | 400 | годы кейса в списке `(2025)`, серым |
| `text-h1-semibold` | 18 / 1.4 | 600 | заголовки секций и кейсов на главной: `[02] About me`, `[01.1] Medical Courier App` |
| `text-h2` | 16 / 1.4 | 500 | сейчас не используется |
| `text-h2-bold` | 16 / 1.4 | 700 | сейчас не используется |
| `text-body` | 16 / 1.45 | 400 | абзацы, значения в мета-таблице |
| `text-body-medium` | 16 / 1.45 | 500 | описание принципа, активный пункт TOC |
| `text-body-bold` | 16 / 1.45 | 700 | лейбл «Principles» |
| `text-caption` | 16 / 1.4 | 400 | навигация, годы, футер |
| `text-caption-medium` | 16 / 1.4 | 500 | лейблы мета-таблицы кейса |
| `text-caption-bold` | 16 / 1.4 | 700 | лейблы «Now», «Focus», «Info», «On this page» |
| `text-link` | 16 / 1.4 | 700 | «View case →» |
| `text-title` | 24 / 1.15, −0.02em | 600 | заголовок окна «The mark» |
| `text-small` | 13 / 1.55 | 400 | абзацы окна «The mark» |
| `text-label-small` | 12 / 1.2 | 500 | «[ THE MARK ]» |
| `text-micro` | 11 / 1.2 | 400 | подпись под монетой |
| `text-display` | 24 / 1.4 | 600 | заголовок страницы кейса (h1) |
| `text-stat` | 40 / 1.4 | 500 | цифра в плашке кейса |
| `text-label` | 12 / 1.4, +0.04em | 400 | метки кейса: «[ ABOUT ]», PRODUCT, «Next case» |

Стрелки ↗ → ↓ ↑ ← — символы шрифта в тексте, не иконки.

## Layout

- Макет — 1440 px, **5 колонок**, поля 16, гаттер 16, колонка 268.8. Контент на всю ширину минус поля; отдельного `max-width` в макете нет.
- Ритм по 8-pt: 8 (лейбл → значение), 16 (поля, гаттеры), 24 (между элементами), 32 (линейка секции → заголовок), 48 (заголовок → контент), 96 (между всеми блоками).
- Шапка: 88 px до нижней линейки, закреплена сверху (`position: sticky`), фон `bg`, контент уходит под неё. Слева только логотип 40×40 (ссылка на главную); справа меню About · Projects ▾ · CV ↗ · Contact ▾ и En / It. Шапка стоит на той же 5-колоночной сетке, что и главная: текст «About» — по линии 4-й колонки (как «Info» в About), остальные пункты идут подряд с одинаковыми промежутками, En / It прижат к правому полю. На странице кейса текст первого пункта стоит по линии колонки текста кейса. Если места мало, меню сдвигается влево и не заходит на En / It. На мобильном меню растянуто на всю ширину: первый пункт по левому полю, последний по правому, промежутки одинаковые. Якоря получают `scroll-margin-top` на высоту шапки, липкие элементы ниже считают `top` от `--header-height`.
- Мобильная шапка: две строки — логотип и En / It сверху, меню снизу; выпадающие панели на всю ширину между полями.
- Интро: имя и роль в 1-й колонке, лид — колонки 3–5, отступ первой строки (в тексте ведущие пробелы). Ниже — «Now» (кол. 1), «Focus» (кол. 2) и «Education» (кол. 3), справа «Scroll ↓».
- Кейс в списке: строка заголовка `[01.1] Medical Courier App (2025)` — номер и название полужирным 18, годы после названия обычным серым, отступ 12; отдельной колонки с годами нет; подпись проекта (кол. 2); ниже обложка на колонки 1–3 (520 px высотой) и справа мета-таблица на колонки 4–5 (лейбл в кол. 4, значение в кол. 5), описание и «View case →» между двумя сильными линейками, прижаты к низу обложки.
- About: портрет на колонки 1–2 (560 px), фото «sunset» в кол. 3 прижато к низу, имя и Info в кол. 4, список фактов в кол. 5.
- How I work: лид в кол. 3–5, таблица из 4 строк: «Principles» (кол. 2), номер + название (кол. 3), описание (кол. 4), инструменты серым (кол. 5).
- Kind words: три цитаты в колонках 2, 3 (смещена вниз) и 5; символ-лист в кол. 4, под ним по центру кнопка «+», открывающая окно «The mark».
- Футер: копирайт слева, «Back to top ↑» справа, между двумя линейками.
- Страница кейса: сетка из трёх колонок 351 / 321 / 704 (токен `--case-columns`, гаттер 16). Колонка 1 — липкое оглавление (`top` = высота шапки + 32), колонка 2 — метка раздела, колонка 3 — заголовок и текст; картинки занимают колонки 2–3 (1041 px), обложка — всю ширину между полями. Ритм: заголовок 40 под шапкой, мета 48 ниже; About, обложка и цифры через 64; разделы через 96, внутри: линейка → 32 → заголовок → 16 → текст → 48 → картинка → 16 → подпись. Второй заголовок внутри раздела (после картинки) — `chapter__body--continued`, 48 сверху. На мобильном всё в одну колонку, оглавление — обычный блок над контентом.

**Мобильный (≤ 767 px):** в макете не нарисован. До появления макета — одна колонка, поля 16, порядок блоков как в DOM, левая колонка кейса становится обычным блоком над контентом. Это временное решение, его нужно подтвердить.

## Elevation & Depth

Глубины нет. Ни теней, ни размытий, ни наложений. Слои разделяются только линейками 1 px и пустым местом. Исключения — окно «The mark» (белая карточка поверх затемнения `scrim`) и выпадающие панели шапки: белые, с мягкой тенью `--shadow-panel`. Больше тени нигде не используются.

## Shapes

Все углы прямые (радиус 0). Изображения — прямоугольники без рамок. Единственные не-прямоугольные формы — логотип и символ-лист, кнопки «+» / «×» и карточка окна «The mark» (радиус 24), а также элементы шапки: пункты меню при наведении и выпадающие панели — радиус 4, строки в панелях — 2, миниатюры прямые; подсказка «Email copied» — пилюля.

## Components

- **Header** — закреплён сверху. Логотип без подписи — ссылка на главную (имя есть в интро). Меню: About (якорь), Projects ▾ (выпадающий список кейсов), CV ↗, Contact ▾ (Telegram, LinkedIn, Email), затем En / It серым. Пункт под курсором или открытый — плашка `control` с радиусом 4. Линейка `rule-soft` (серая) снизу в пределах полей. Одинаков на главной и на кейсе («← All work» убран: на главную ведёт логотип, на другие кейсы — Projects).
- **Dropdown** — белая панель с тенью «вплывает» с лёгким наклоном (rotateX), шеврон поворачивается. Открывается наведением (CSS, работает без JS), фокусом с клавиатуры и кликом (`is-open` от JS); закрывается кликом мимо и Esc. В Projects строка: миниатюра — кадр покоя видео-обложки, чёрно-белый, при наведении цветной; название, подпись серым и «↗» серым, как в Contact; годов нет. В Contact строка: линейная иконка 16 px, название, «↗» или «copy» серым.
- **Toast** — «Email copied»: тёмная пилюля снизу по центру, появляется на 1.6 с после копирования адреса. Текст в HTML; без JS пункт Email — обычный mailto.
- **Section title** — `[NN]` и название полужирным 18 в одну строку через 12 px, над ним сильная линейка через всю ширину.
- **Case card** — не карточка: обложка + мета-таблица на линейках. Ссылка «View case →» акцентным цветом между двумя сильными линейками.
- **Meta table** — пары лейбл (`muted`, Medium) / значение (`text`, Regular), разделитель `rule-soft`.
- **Principles table** — строки на `rule-soft`, четыре колонки.
- **Case cover (видео)** — в покое чёрно-белое и стоит на кадре покоя (по умолчанию первый; другой задаётся в `src` как `#t=<сек>`), при наведении цветное и играет с начала. Фон всех обложек в покое — тёмно-серый `--color-cover-rest` (как у Courier): светлое видео затемняется модификатором видео `--dim`; у почти чёрного видео обложка получает `--lift` — поверх кладётся серый слой в режиме lighten с вырезом под экран, так фон светлеет, а экран остаётся тёмным и чётким. Вырез подогнан под кадр покоя конкретного видео.
- **Quote** — текст цитаты серым, автор жирным, роль серым.
- **Mark toggle** — кнопка-пилюля с плюсом под символом-листом; при наведении плюс делает оборот 360°. В окне та же кнопка белая, плюс повёрнут в «×».
- **Mark story** — окно с историей знака (popover, работает без JS): «[ THE MARK ]», заголовок, фото монеты в пунктирном круге с подписью, три абзаца. Закрывается «×», Esc и кликом по фону.
- **TOC (кейс)** — заголовок «Context», пункты `NN  Название` серым, вертикальная линия `rule-soft` слева; активный пункт — `accent-active` Medium + маркер 3 px. Активен самый нижний раздел в верхней трети экрана; несколько разделов могут вести к одному пункту через `data-toc-section="<id>"`.
- **Case meta** — четыре пары метка / значение над линейкой `rule`; на мобильном две колонки.
- **Case stats** — четыре плашки `surface-sunken` без скругления: метка сверху, цифра и подпись снизу.
- **Chapter** — раздел кейса: метка «[ NAME ]» слева, справа заголовок `text-h1`, абзацы, список «**Термин** — пояснение», затем картинки с подписями `NN · …` серым. Ссылки внутри раздела (`chapter__link`) — `accent-active` с подчёркиванием.
- **Next case** — «Next case», `[01.N] Название` и «View case →» между двумя линейками; «View case →» прижат к правому краю на строке названия (на мобильном — под ним, слева); ниже футер кейса без своей линейки.
- **Footer** — копирайт и «Back to top ↑».

## Do's and Don'ts

**Do**
- Держать только два кегля; выделять весом и цветом `muted`.
- Строить блоки на линейках и колонках сетки.
- Оставлять фон `#edede9`, акцент (`accent` / `accent-active`) — только на ссылках-действиях и активном TOC.
- Использовать символы-стрелки шрифта вместо иконок (исключение — три линейные иконки в Contact, инлайн SVG; шеврон ▾ тоже SVG).

**Don't**
- Не превращать кейсы и цитаты в карточки с фоном, тенью или скруглением. Тень — только у выпадающих панелей шапки.
- Не добавлять градиенты, glow, стеклянные эффекты, фиолетовые/неоновые темы.
- Не делать тёмную тему по умолчанию и не переключать на неё сайт.
- Не вводить третий кегль, вторую гарнитуру, капс-заголовки «для акцента» (мелкая шкала окна «The mark» и шкала страницы кейса — оговорённые исключения).
- Не собирать теги в «пилюли» — ключевые слова в макете идут строкой через «·».
- Не красить акцентом что-то, кроме действий и активного состояния.

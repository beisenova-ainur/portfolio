---
version: 0.1
name: Ainur Beisenova — Portfolio
description: >
  Тихий швейцарский моноширинный портфолио-сайт. Одна гарнитура (Geist Mono),
  два кегля, тёплый светло-серый фон, тонкие линейки вместо карточек,
  сетка из 5 колонок. Иерархия — весом и цветом, не размером.
source:
  figma_file: 6IfQHuGEAsZcYllO6q4v9S
  home: "71:818 — Wireframe 3 — clean (5 cols · type scale)"
  type_scale: "53:444 — Type scale & spacing (Page 1)"
  case: "121:5598 — Case — AskBefore · scroll story (Web version)"

colors:
  bg:            "#edede9"   # фон страницы
  text:          "#151515"   # основной текст, сильные линейки
  muted:         "#8a8a85"   # подписи, лейблы, вторичный текст
  rule:          "#151515"   # линейки между секциями
  rule-soft:     "#c8c8c3"   # линейки внутри блоков (мета-таблица, TOC)
  placeholder:   "#d9d9d6"   # плашка-заглушка обложки кейса
  media-dark:    "#2a2a28"   # плашка-заглушка фото в About
  accent:        "#f0643c"   # «View case →», активный пункт TOC

typography:
  family: "Geist Mono"
  h1:             { size: 18px, weight: 500, line-height: 1.4 }
  h1-regular:     { size: 18px, weight: 400, line-height: 1.4 }
  h2:             { size: 16px, weight: 500, line-height: 1.4 }
  h2-bold:        { size: 16px, weight: 700, line-height: 1.4 }
  body:           { size: 16px, weight: 400, line-height: 1.45 }
  body-medium:    { size: 16px, weight: 500, line-height: 1.45 }
  body-bold:      { size: 16px, weight: 700, line-height: 1.45 }
  caption:        { size: 16px, weight: 400, line-height: 1.4 }
  caption-medium: { size: 16px, weight: 500, line-height: 1.4 }
  caption-bold:   { size: 16px, weight: 700, line-height: 1.4 }
  link:           { size: 16px, weight: 700, line-height: 1.4 }

rounded:
  none: 0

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
  case-columns: "388fr 178fr 260fr 534fr"   # сетка кейса, --case-columns
  header-height: 88px
  breakpoint: "mobile ≤ 767px, desktop ≥ 768px"

components:
  header:        { text: "{typography.caption}", color: "{colors.text}", border-bottom: "1px {colors.rule}", height: "{layout.header-height}" }
  intro-name:    { text: "{typography.h1}", color: "{colors.text}" }
  intro-role:    { text: "{typography.h1}", color: "{colors.muted}" }
  intro-lead:    { text: "{typography.h1}", color: "{colors.text}" }
  section-title: { number: "{typography.h2-bold}", label: "{typography.h2}" }
  meta-label:    { text: "{typography.caption-bold}", color: "{colors.muted}" }
  case-meta-row: { label: "{typography.caption-medium} {colors.muted}", value: "{typography.body} {colors.text}", divider: "1px {colors.rule-soft}" }
  case-link:     { text: "{typography.link}", color: "{colors.accent}", border-y: "1px {colors.rule}" }
  case-cover:    { background: "{colors.placeholder}", radius: "{rounded.none}" }
  principles:    { row-divider: "1px {colors.rule-soft}" }
  quote:         { text: "{typography.body}", color: "{colors.muted}", author: "{typography.caption-bold}" }
  toc:           { title: "{typography.caption-bold} {colors.muted}", item: "{typography.body} {colors.muted}", item-active: "{typography.body-medium} {colors.accent}", line: "1px {colors.rule-soft}", marker: "3px {colors.accent}" }
  footer:        { text: "{typography.caption}", border-top: "1px {colors.rule}" }
---

# DESIGN.md

Source of truth в коде — `css/tokens.css`, `css/typography.css`, `css/main.css`. Этот файл описывает намерение дизайна. Если код и документ разошлись, верить коду и спросить, обновлять ли документ.

## Overview

Портфолио продуктового дизайнера в MedTech. Настроение спокойное, документальное, «как техническая спецификация»: моноширинный шрифт, линейки, табличные пары «лейбл — значение», много воздуха. Никаких декоративных приёмов: дизайн держится на сетке и ритме.

Главная — одна длинная страница: шапка → интро → (01) Selected work (три кейса) → (02) About me → (03) How I work → (04) Kind words → футер.

Страница кейса — «scroll story»: слева фиксированная колонка с названием проекта и оглавлением «On this page», справа шаги `01 / 09 … 09 / 09` с изображениями и подписями.

## Colors

Палитра почти монохромная, тёплая.

- `--color-bg` `#edede9` — фон всего сайта. Не белый.
- `--color-text` `#151515` — текст и сильные линейки между секциями.
- `--color-muted` `#8a8a85` — лейблы, подписи, вторичный текст, неактивные пункты TOC. Иерархия строится в основном этим цветом.
- `--color-rule-soft` `#c8c8c3` — тонкие линейки внутри блока (строки мета-таблицы кейса, таблица принципов, вертикаль TOC).
- `--color-placeholder` `#d9d9d6`, `--color-media-dark` `#2a2a28` — временные плашки вместо изображений. Уйдут, когда появятся реальные картинки.
- `--color-accent` `#f0643c` — единственный акцент: ссылка «View case →» и активный пункт оглавления.

Логотип и символ-лист в SVG нарисованы цветом `#1c1c1a` прямо в файле — это ассет, не токен.

## Typography

Одна гарнитура — **Geist Mono**, локально (`assets/fonts/GeistMono[wght].woff2`, вариативный).

Правило макета: **только два кегля** — 18 для H1, 16 для всего остального. Иерархия = вес (Regular 400 / Medium 500 / Bold 700) + цвет (`muted`).

| Класс | Кегль / интерлиньяж | Вес | Где |
|---|---|---|---|
| `text-h1` | 18 / 1.4 | 500 | имя, роль, лид в интро, название кейса |
| `text-h1-regular` | 18 / 1.4 | 400 | подзаголовок кейса, номер `(01.3)` |
| `text-h2` | 16 / 1.4 | 500 | название секции, имя кейса в списке |
| `text-h2-bold` | 16 / 1.4 | 700 | номер секции `(02)` |
| `text-body` | 16 / 1.45 | 400 | абзацы, значения в мета-таблице |
| `text-body-medium` | 16 / 1.45 | 500 | описание принципа, активный пункт TOC |
| `text-body-bold` | 16 / 1.45 | 700 | лейбл «Principles» |
| `text-caption` | 16 / 1.4 | 400 | навигация, годы, футер |
| `text-caption-medium` | 16 / 1.4 | 500 | лейблы мета-таблицы кейса |
| `text-caption-bold` | 16 / 1.4 | 700 | лейблы «Now», «Focus», «Info», «On this page» |
| `text-link` | 16 / 1.4 | 700 | «View case →» |

Стрелки ↗ → ↓ ↑ ← — символы шрифта в тексте, не иконки.

## Layout

- Макет — 1440 px, **5 колонок**, поля 16, гаттер 16, колонка 268.8. Контент на всю ширину минус поля; отдельного `max-width` в макете нет.
- Ритм по 8-pt: 8 (лейбл → значение), 16 (поля, гаттеры), 24 (между элементами), 32 (линейка секции → заголовок), 48 (заголовок → контент), 96 (между всеми блоками).
- Шапка: 88 px до нижней линейки. Логотип 40×40 слева; Telegram / CV / LinkedIn начинаются с 4-й колонки; En / It прижат вправо.
- Интро: имя и роль в 1-й колонке, лид — колонки 3–5, отступ первой строки (в тексте ведущие пробелы). Ниже — «Now» (кол. 1) и «Focus» (кол. 2), справа «Scroll ↓».
- Кейс в списке: строка заголовка `(01.1) TAVO` + подпись проекта (кол. 2) + годы (кол. 5); ниже обложка на колонки 1–3 (520 px высотой) и справа мета-таблица на колонки 4–5 (лейбл в кол. 4, значение в кол. 5), описание и «View case →» между двумя сильными линейками, прижаты к низу обложки.
- About: портрет на колонки 1–2 (560 px), фото «sunset» в кол. 3 прижато к низу, имя и Info в кол. 4, список фактов в кол. 5.
- How I work: лид в кол. 3–5, таблица из 4 строк: «Principles» (кол. 2), номер + название (кол. 3), описание (кол. 4), инструменты серым (кол. 5).
- Kind words: три цитаты в колонках 2, 3 (смещена вниз) и 5; символ-лист в кол. 4.
- Футер: копирайт слева, «Back to top ↑» справа, между двумя линейками.
- Страница кейса: левая колонка 404 px фиксирована (`top` = высота шапки + 32), контент справа начинается с x = 420 и живёт на собственной сетке (колонки 178 / 260 / 534; в коде — токен `--case-columns`, пропорции 388 / 178 / 260 / 534, шапка кейса стоит на той же сетке). Шаг: линейка → `NN / 09` + заголовок + текст + «Keywords» слева, справа два изображения с подписями `NN.1`, `NN.2`, ниже широкое `NN.3`. В конце — «Next case» и футер.

**Мобильный (≤ 767 px):** в макете не нарисован. До появления макета — одна колонка, поля 16, порядок блоков как в DOM, левая колонка кейса становится обычным блоком над контентом. Это временное решение, его нужно подтвердить.

## Elevation & Depth

Глубины нет. Ни теней, ни размытий, ни наложений. Слои разделяются только линейками 1 px и пустым местом.

## Shapes

Все углы прямые (радиус 0). Изображения — прямоугольники без рамок. Единственные не-прямоугольные формы — логотип и символ-лист.

## Components

- **Header** — логотип-ссылка на главную, внешние ссылки с «↗», переключатель En / It, на кейсе добавлен «← All work». Линейка `rule` снизу.
- **Section title** — `(NN)` жирным + название Medium в одну строку, над ним сильная линейка через всю ширину.
- **Case card** — не карточка: обложка + мета-таблица на линейках. Ссылка «View case →» акцентным цветом между двумя сильными линейками.
- **Meta table** — пары лейбл (`muted`, Medium) / значение (`text`, Regular), разделитель `rule-soft`.
- **Principles table** — строки на `rule-soft`, четыре колонки.
- **Quote** — текст цитаты серым, автор жирным, роль серым.
- **TOC (кейс)** — заголовок «On this page», пункты `NN  Название` серым, вертикальная линия `rule-soft` слева; активный пункт — `accent` + маркер 3 px.
- **Footer** — копирайт и «Back to top ↑».

## Do's and Don'ts

**Do**
- Держать только два кегля; выделять весом и цветом `muted`.
- Строить блоки на линейках и колонках сетки.
- Оставлять фон `#edede9`, акцент — только на ссылках-действиях и активном TOC.
- Использовать символы-стрелки шрифта вместо иконок.

**Don't**
- Не превращать кейсы и цитаты в карточки с фоном, тенью или скруглением.
- Не добавлять градиенты, glow, стеклянные эффекты, фиолетовые/неоновые темы.
- Не делать тёмную тему по умолчанию и не переключать на неё сайт.
- Не вводить третий кегль, вторую гарнитуру, капс-заголовки «для акцента».
- Не собирать теги в «пилюли» — ключевые слова в макете идут строкой через «·».
- Не красить акцентом что-то, кроме действий и активного состояния.

# Padaria Brasil: website concept

A redesign concept for **Padaria Brasil**, a Brazilian bakery in Framingham, MA (since 1997).

Live preview: https://natansouza-dev.github.io/padaria-brasil-concept/

## Ideas behind it

- **The display case.** The design borrows from a Brazilian padaria counter: paper-bag cream, sign-painter navy and little red price tags.
- **Clarity for every customer.** Each item shows the Portuguese name, the English name, a one-line explanation and the price. The "first time here?" section explains six classics, with how to pronounce them.
- **Bilingual.** One tap switches the whole page between English and Portuguese. The choice is remembered.
- **A real menu.** Seven categories, instant search (accent-insensitive: "acai" finds "Açaí"), no PDFs or images of text.
- **Cakes that sell themselves.** A filterable gallery of the bakery's own cakes, the filling list, and a three-step "how to order" with what to have ready.
- **Contact that works.** Live open/closed status in Framingham time, hours, map, phone and online ordering links. A quick bar on phones.

## Tech

Static HTML, CSS and vanilla JavaScript. No build step, no dependencies. Images converted to WebP.

```
index.html   structure and English copy (Portuguese in data-pt attributes)
styles.css   design system and layout
script.js    menu, cakes, hours and language toggle
img/         the bakery's own photos
```

Menu prices come from the bakery's online ordering on Slice (December 2026) and should be confirmed before launch.

# Лабораторна №7 — новорічна листівка

- Методологія **BEM**: блоки `page`, `snow`, `garland`, `card`, `button`, `tree`, `gift`, кожен у власному файлі `scss/blocks/_назва.scss`.
- Препроцесор **Sass (SCSS)**: загальні значення в `scss/_variables.scss`, міксини в `scss/_mixins.scss`, цикли `@for`/`@each` для сніжинок і гірлянди.
- Усі стилі написані з нуля і лежать тільки в цій папці.

Компіляція:

```bash
npx sass scss/main.scss css/style.css --no-source-map
```

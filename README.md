# Веб-технології: практичні та лабораторні роботи

Персональний сайт студента з усіма роботами курсу. Публікується через GitHub Pages.

- Сайт: `https://st9855219-source.github.io/web-technologies/`
- Репозиторій: `https://github.com/st9855219-source/web-technologies`

## Структура

```
index.html                    головна сторінка (про мене, списки робіт)
css/style.css                 спільні стилі сайту
img/                          зображення сайту
practicals/
  practical-1/                Практична №1: таблиця розкладу на місяць
  practical-2/                Практична №2: стилізація форми з лаб. 1
  practical-3/                Практична №3: головна сторінка YouTube на FlexBox
  practical-4/                Практична №4: клавіатура на CSS Grid
labs/
  lab-1/                      Лабораторна №1: форма реєстрації (webhook.site)
  lab-2/                      Лабораторна №2: CSS-селектори (lab2.html + lab2.css)
  lab-3/                      Лабораторна №3: головна сторінка YouTube на FlexBox
  lab-4/                      Лабораторна №4: тижневий планер на CSS Grid
  lab-5/                      Лабораторна №5: головна сторінка портфоліо
  lab-6/                      Лабораторна №6: CSS-анімація спрайта та фону
  lab-7/                      Лабораторна №7: новорічна листівка (BEM + SCSS)
  lab-8/                      Лабораторна №8: адаптивна версія сторінки з лаб. 5
```

## Публікація (практична №1, пункти 1–4)

```bash
git init
git add .
git commit -m "Персональний сайт і роботи з веб-технологій"
git branch -M main
git remote add origin https://github.com/st9855219-source/web-technologies.git
git push -u origin main
```

Далі на GitHub відкрийте **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
оберіть гілку `main` і папку `/ (root)`, натисніть **Save**. За хвилину-дві сайт буде доступний за адресою
`https://st9855219-source.github.io/web-technologies/`.

Найкраще комітити кожну роботу окремо, наприклад `git commit -m "Практична №3: FlexBox"`.

## Що замінити перед здачею

| Де | Що замінити |
|---|---|
| `img/avatar.svg` | фото (тоді змініть `src` в `index.html` і `labs/lab-5`, `labs/lab-8`) |
| `practicals/practical-1/index.html` | перевірити, чи розклад актуальний |
| `labs/lab-1/index.html` | `action` форми на свою адресу з https://webhook.site/ |
| `labs/lab-5`, `labs/lab-8` | посилання `template-link` на шаблон у Figma |

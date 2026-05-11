# ИнфоПортал — React + Vite

Это версия проекта, где страницы и компоненты разделены по файлам.

## Структура

```text
src/
  App.jsx
  main.jsx
  styles.css

  data/
    siteData.js

  hooks/
    useHashRoute.js

  utils/
    routes.js

  components/
    ArticleCompact.jsx
    Breadcrumbs.jsx
    Button.jsx
    CategoryButtons.jsx
    ContentBlock.jsx
    Footer.jsx
    FormField.jsx
    Header.jsx
    Layout.jsx
    Meta.jsx
    NewsRow.jsx
    Pagination.jsx
    Sidebar.jsx
    Thumb.jsx
    TopBar.jsx
    Widget.jsx

  pages/
    AuthPage.jsx
    DetailPage.jsx
    HomePage.jsx
    LegalPage.jsx
    ListingPage.jsx
    NotFound.jsx
```

## Страницы

- Главная
- Список новостей
- Категория новостей
- Список статей
- Категория статей
- Детальная новость
- Детальная статья
- Вход
- Регистрация
- Политика конфиденциальности
- Согласие
- Cookie
- Disclaimer
- 404

## Запуск

```bash
npm install
npm run dev
```

Обычно проект откроется по адресу:

```text
http://localhost:5173
```

## Публикация

Для Vercel / Netlify:

```bash
npm run build
```

Папка для публикации:

```text
dist
```



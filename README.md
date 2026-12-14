# NoteHub (05-notehub)

Вебзастосунок для роботи з колекцією нотаток (отримання, створення, видалення, пошук та пагінація), створений у межах домашнього завдання №5.

## Основні можливості

- Отримання пагінованого списку нотаток із бекенда (`page`, `perPage`).
- Відкладений пошук нотаток за ключовим словом (`search`) із використанням `use-debounce`.
- Перемикання сторінок через `react-paginate` (відображається, коли сторінок більше 1).
- Створення нових нотаток у модальному вікні (`createPortal`, закриття по кліку на бекдроп та клавіші `Escape`) з формою на `Formik` і валідацією через `Yup`.
- Видалення нотаток і автоматичне оновлення кешу серверних даних через `@tanstack/react-query`.

## Стек технологій

- React, TypeScript, Vite
- `@tanstack/react-query`
- `axios`
- `formik`, `yup`
- `react-paginate`
- `use-debounce`
- `modern-normalize` та CSS-модулі

## Налаштування та запуск

1. Встановіть залежності:

```bash
npm install

```

2. Створіть файл `.env` у корені проєкту на основі `.env.example` та додайте персональний ключ доступу з документації API:

```env
VITE_NOTEHUB_TOKEN=ваш_токен

```

3. Запустіть проєкт у режимі розробки:

```bash
npm run dev

```

4. Інші корисні команди:

```bash
npm run build
npm run lint
npx prettier --write .

```

## Посилання

- Документація API: [https://notehub-public.goit.study/api/docs](https://notehub-public.goit.study/api/docs)

# Express сервер (home-work-60)

Простий сервер на **Node.js + Express** з маршрутизацією для користувачів та статей, побудований за патерном **MVC**.

## Встановлення

Переконайся, що ти в папці `home-work-60`:

```bash
cd home-work-60
npm install
```

> За бажанням можна використовувати `yarn`:

```bash
yarn install
```

## Запуск

Старт сервера (порт **3000**):

```bash
npm start
```

або в режимі розробки з автоматичним перезапуском (якщо є `nodemon`):

```bash
npm run dev
```

## Основні файли

- `server.js` — створює застосунок Express, підключає маршрути:
  - `routes/root.routes.js`
  - `routes/users.routes.js`
  - `routes/articles.routes.js`
- `routes/` — файли маршрутів.
- `controllers/` — контролери з логікою обробки запитів.

## Маршрути

- `GET /` → `Get root route`

### Users

- `GET /users` → `Get users route`
- `POST /users` → `Post users route`
- `GET /users/:userId` → `Get user by Id route: {userId}`
- `PUT /users/:userId` → `Put user by Id route: {userId}`
- `DELETE /users/:userId` → `Delete user by Id route: {userId}`

### Articles

- `GET /articles` → `Get articles route`
- `POST /articles` → `Post articles route`
- `GET /articles/:articleId` → `Get article by Id route: {articleId}`
- `PUT /articles/:articleId` → `Put article by Id route: {articleId}`
- `DELETE /articles/:articleId` → `Delete article by Id route: {articleId}`

Усі відповіді — **простий текст**, що спрощує перевірку і відладку.


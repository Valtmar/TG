# Telegram Web App

Полноценное Telegram приложение с интеграцией бота и Web App.

## Возможности

- Telegram Bot с командами
- Telegram Web App интерфейс
- Отправка данных из Web App в чат
- Адаптивный дизайн
- Поддержка Telegram темы

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка

Файл `.env` уже содержит ваш токен бота:
```
BOT_TOKEN=6503095006:AAGOwlYR31Ib9wLXIN_QlGfpJmbxgrzagpc
PORT=3000
WEBAPP_URL=http://localhost:3000
```

### 3. Запуск для локальной разработки

```bash
npm start
```

Или для разработки с автоперезагрузкой:
```bash
npm run dev
```

Сервер запустится на http://localhost:3000

## Настройка бота для работы с Web App

### Вариант 1: Локальная разработка (через ngrok)

Для тестирования Web App локально, вам нужен публичный URL. Используйте ngrok:

1. Установите ngrok: https://ngrok.com/download
2. Запустите ngrok:
   ```bash
   ngrok http 3000
   ```
3. Скопируйте HTTPS URL (например, `https://abc123.ngrok.io`)
4. Обновите `.env`:
   ```
   WEBAPP_URL=https://abc123.ngrok.io
   ```
5. Перезапустите сервер

### Вариант 2: Деплой на сервер

Задеплойте приложение на любой хостинг:
- Heroku
- Vercel
- Railway
- DigitalOcean
- VPS

Обновите `WEBAPP_URL` в `.env` на URL вашего сервера.

## Команды бота

- `/start` - Начать работу с ботом
- `/help` - Показать справку
- `/app` - Открыть Web App

## Структура проекта

```
telegram-web-app/
├── server.js           # Главный серверный файл
├── package.json        # Зависимости проекта
├── .env               # Конфигурация (токены, URL)
├── .env.example       # Пример конфигурации
└── public/            # Статические файлы
    ├── index.html     # Главная страница
    └── app.html       # Telegram Web App
```

## Как работает приложение

1. Пользователь открывает бота в Telegram
2. Бот отправляет приветственное сообщение с кнопкой
3. При нажатии на кнопку открывается Web App
4. Пользователь заполняет форму в Web App
5. Данные отправляются обратно в чат Telegram

## Разработка

### Добавление новых команд

Отредактируйте `server.js`:

```javascript
bot.onText(/\/mycommand/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Ваш ответ');
});
```

### Изменение Web App

Отредактируйте `public/app.html` для изменения интерфейса и функционала Web App.

## Деплой

### Heroku

```bash
heroku create
git push heroku main
heroku config:set BOT_TOKEN=your_token
heroku config:set WEBAPP_URL=https://your-app.herokuapp.com
```

### Railway

1. Создайте новый проект на Railway
2. Подключите репозиторий
3. Добавьте переменные окружения
4. Деплой произойдет автоматически

## Полезные ссылки

- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Telegram Web Apps](https://core.telegram.org/bots/webapps)
- [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api)

## Поддержка

Если возникли вопросы или проблемы, проверьте:
1. Правильность токена бота
2. Доступность WEBAPP_URL (должен быть HTTPS для продакшена)
3. Логи сервера в консоли

## Лицензия

MIT

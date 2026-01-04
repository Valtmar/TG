# Запуск с ngrok

## Шаг 1: Установите ngrok
Скачайте с https://ngrok.com/download

## Шаг 2: Запустите ваш сервер
```bash
npm start
```

## Шаг 3: В новом терминале запустите ngrok
```bash
ngrok http 3000
```

## Шаг 4: Скопируйте HTTPS URL
Ngrok покажет что-то вроде:
```
Forwarding https://abc123.ngrok-free.app -> http://localhost:3000
```

## Шаг 5: Обновите .env
Замените в файле .env:
```
WEBAPP_URL=https://abc123.ngrok-free.app
```

## Шаг 6: Перезапустите сервер
Ctrl+C и снова npm start

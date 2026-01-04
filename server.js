require('dotenv').config();
const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = process.env.WEBAPP_URL || `http://localhost:${PORT}`;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Check if BOT_TOKEN is provided
if (!BOT_TOKEN) {
  console.error('ERROR: BOT_TOKEN is not defined!');
  console.error('Please set BOT_TOKEN environment variable on Render.');
  console.error('Available env vars:', Object.keys(process.env).filter(k => !k.includes('SECRET')));
  process.exit(1);
}

// Remove trailing slash from WEBAPP_URL if present
const cleanWebAppUrl = WEBAPP_URL.replace(/\/$/, '');

console.log('BOT_TOKEN is set:', BOT_TOKEN.substring(0, 10) + '...');
console.log('WEBAPP_URL:', cleanWebAppUrl);
console.log('PORT:', PORT);
console.log('Environment:', NODE_ENV);

// Initialize bot based on environment
let bot;
if (NODE_ENV === 'production') {
  // Use webhook for production (Render)
  console.log('Initializing bot in WEBHOOK mode for production...');
  bot = new TelegramBot(BOT_TOKEN, { webHook: { port: PORT } });

  const webhookUrl = `${cleanWebAppUrl}/bot${BOT_TOKEN}`;

  // Delete webhook first to avoid conflicts
  bot.deleteWebHook().then(() => {
    console.log('Old webhook deleted');
    return bot.setWebHook(webhookUrl);
  }).then(() => {
    console.log('Webhook set successfully:', webhookUrl);
    return bot.getWebHookInfo();
  }).then(info => {
    console.log('Current webhook info:', JSON.stringify(info, null, 2));
  }).catch(err => {
    console.error('Failed to set webhook:', err);
  });
} else {
  // Use polling for local development
  console.log('Initializing bot in POLLING mode for development...');
  bot = new TelegramBot(BOT_TOKEN, { polling: true });
}

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));

// Bot commands
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const userName = msg.from.first_name || 'User';

  bot.sendMessage(chatId, `Привет, ${userName}! 👋\n\nДобро пожаловать в наше приложение!`, {
    reply_markup: {
      keyboard: [
        [{ text: '🚀 Открыть приложение', web_app: { url: `${cleanWebAppUrl}/app` } }]
      ],
      resize_keyboard: true
    }
  });
});

bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId,
    `📖 Помощь:\n\n` +
    `/start - Начать работу с ботом\n` +
    `/help - Показать это сообщение\n` +
    `/app - Открыть Web App`
  );
});

bot.onText(/\/app/, (msg) => {
  const chatId = msg.chat.id;

  bot.sendMessage(chatId, 'Нажмите кнопку ниже, чтобы открыть приложение:', {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🚀 Запустить приложение', web_app: { url: `${cleanWebAppUrl}/app` } }]
      ]
    }
  });
});

// Handle web app data
bot.on('web_app_data', (msg) => {
  const chatId = msg.chat.id;
  const data = JSON.parse(msg.web_app_data.data);

  console.log('Received data from Web App:', data);

  bot.sendMessage(chatId,
    `✅ Данные получены!\n\n` +
    `Имя: ${data.name || 'Не указано'}\n` +
    `Email: ${data.email || 'Не указано'}\n` +
    `Сообщение: ${data.message || 'Не указано'}`
  );
});

// Webhook endpoint for production
if (NODE_ENV === 'production') {
  app.post(`/bot${BOT_TOKEN}`, (req, res) => {
    bot.processUpdate(req.body);
    res.sendStatus(200);
  });
}

// Web routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/app', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

// API endpoints
app.post('/api/submit', (req, res) => {
  console.log('Form data received:', req.body);
  res.json({ status: 'success', message: 'Data received' });
});

// Error handling
bot.on('polling_error', (error) => {
  console.log('Polling error:', error);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Web App URL: ${WEBAPP_URL}`);
  console.log('Bot is active and listening for messages...');
});

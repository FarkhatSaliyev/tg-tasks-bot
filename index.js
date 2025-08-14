// index.js
require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");
const { fetchTasks } = require("./src/google");

const token = process.env.BOT_TOKEN;
const docId = process.env.GOOGLE_DOC_ID;

// Validate environment variables
if (!token) {
  console.error("❌ Missing BOT_TOKEN in .env file");
  console.error("Please add your Telegram bot token to the .env file");
  process.exit(1);
}

if (!docId) {
  console.error("❌ Missing GOOGLE_DOC_ID in .env file");
  console.error("Please add your Google Doc ID to the .env file");
  process.exit(1);
}

console.log("✅ Environment variables loaded successfully");
console.log(`📝 Google Doc ID: ${docId}`);

const bot = new TelegramBot(token, { polling: true });

// (optional) show commands in Telegram UI
bot.setMyCommands([
  { command: "start", description: "Greet and instructions" },
  { command: "todo", description: "Show tasks from Google Doc" },
  {
    command: "todo_all",
    description: "Show *all* bullets (same as /todo for now)",
  },
  { command: "help", description: "How to use this bot" },
]);

bot.onText(/\/start/, async (msg) => {
  const chatId = msg.chat.id;
  const startParam = msg.text.split(" ")[1]; // Get the parameter after /start

  let customMessage = "";

  await bot.sendMessage(
    chatId,
    `${customMessage}Hi ${msg.from.first_name || "there"} 👋

I fetch your to-do list from a Google Doc.
Commands:
/todo — show tasks (bulleted items)
/todo_all — show all bullets
/help — help`
  );
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `Put your tasks as a *bulleted list* in the shared Google Doc.
Then use:
/todo — show tasks
/todo_all — show all bullets

Tip: keep the bot running with "npm start".`,
    { parse_mode: "Markdown" }
  );
});

// Fun command for "Хватит играться писюха"
bot.onText(/\/pis/, (msg) => {
  bot.sendMessage(msg.chat.id, "Stop playing with it 😄");
});

async function replyWithTasks(chatId) {
  try {
    const tasks = await fetchTasks(docId);
    if (!tasks.length) {
      return bot.sendMessage(
        chatId,
        "No tasks found. Add some bulleted items to your Google Doc."
      );
    }
    const message =
      "📝 *Tasks:*\n" + tasks.map((t, i) => `${i + 1}. ${t}`).join("\n");
    // Telegram has a 4096-char limit; chunk if needed
    const chunks = message.match(/[\s\S]{1,4000}/g) || [message];
    for (const c of chunks) {
      await bot.sendMessage(chatId, c, { parse_mode: "Markdown" });
    }
  } catch (err) {
    console.error(err);
    await bot.sendMessage(chatId, `Error reading Google Doc: ${err.message}`);
  }
}

bot.onText(/\/todo(_all)?/, (msg) => replyWithTasks(msg.chat.id));

// Natural-language trigger (e.g., "tasks", "todo", "list")
bot.on("message", (msg) => {
  const text = (msg.text || "").toLowerCase();
  if (text && !text.startsWith("/")) {
    if (/\b(tasks?|to[\s-]?do|list)\b/.test(text)) {
      return replyWithTasks(msg.chat.id);
    }
  }
});

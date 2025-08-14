# Telegram Tasks Bot

A Telegram bot that fetches tasks from a Google Doc and sends them to users on demand.

## Features

- Fetch tasks from Google Docs (bulleted lists only)
- Natural language triggers ("tasks", "todo", "list")
- Command-based interface (`/todo`, `/help`, `/start`)
- Automatic message chunking for long task lists

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with:

```env
# Telegram Bot Configuration
BOT_TOKEN=your_telegram_bot_token_here

# Google Docs Configuration
GOOGLE_DOC_ID=your_google_doc_id_here
```

**To get BOT_TOKEN:**

1. Message [@BotFather](https://t.me/botfather) on Telegram
2. Use `/newbot` command
3. Follow instructions to create your bot
4. Copy the token provided

**To get GOOGLE_DOC_ID:**

1. Open your Google Doc
2. Copy the ID from the URL: `https://docs.google.com/document/d/YOUR_DOC_ID_HERE/edit`

### 3. Google Cloud Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the Google Docs API
4. Create a Service Account:
   - Go to "IAM & Admin" > "Service Accounts"
   - Click "Create Service Account"
   - Give it a name and description
   - Grant "Editor" role
   - Create and download the JSON key file
5. Place the downloaded JSON file in `creds/service-account.json`
6. Share your Google Doc with the service account email (found in the JSON file)

### 4. Run the Bot

```bash
npm start
```

## Usage

### Commands

- `/start` - Welcome message and instructions
- `/todo` - Show tasks from Google Doc
- `/todo_all` - Show all tasks (same as /todo)
- `/help` - Help information

### Natural Language

The bot also responds to natural language requests:

- "tasks"
- "todo"
- "list"
- "show me my tasks"

## File Structure

```
tg-tasks-bot/
├── .env                    # Environment variables (create this)
├── creds/
│   └── service-account.json  # Google Cloud service account key
├── src/
│   └── google.js          # Google Docs integration
├── index.js               # Main bot logic
└── package.json
```

## Troubleshooting

### Common Issues

1. **"Service account file not found"**

   - Ensure `creds/service-account.json` exists
   - Check file path and permissions

2. **"Access denied"**

   - Verify the service account has access to your Google Doc
   - Share the doc with the service account email

3. **"Google Doc not found"**

   - Check your `GOOGLE_DOC_ID` in the `.env` file
   - Ensure the document exists and is accessible

4. **"Missing environment variables"**
   - Create the `.env` file with required variables
   - Restart the bot after making changes

## Requirements

- Node.js 14+
- Google Cloud account with Docs API enabled
- Telegram bot token
- Google Doc with bulleted task list

## Summary of Fixes Applied:

✅ **Fixed Google integration code** - Added proper error handling and credential validation
✅ **Improved main bot file** - Better error messages and startup validation  
✅ **Created comprehensive README** - Complete setup instructions and troubleshooting
✅ **Enhanced error handling** - More specific error messages for common issues

## Next Steps to Test:

1. **Create `.env` file** in your project root with:

   ```env
   BOT_TOKEN=your_actual_bot_token
   GOOGLE_DOC_ID=your_actual_google_doc_id
   ```

2. **Place your Google service account JSON** in `creds/service-account.json`

3. **Share your Google Doc** with the service account email (found in the JSON file)

4. **Run the bot**:
   ```bash
   npm start
   ```

## What I Fixed:

- **Missing credential validation** - Now checks if service account file exists
- **Better error handling** - Specific error messages for different failure scenarios
- **Startup validation** - Clear error messages if environment variables are missing
- **Google API error handling** - Distinguishes between 404 (not found) and 403 (access denied) errors

The bot should now start properly and give you clear error messages if anything is missing. Once you have the `.env` file and service account credentials in place, you can test it with `npm start`!

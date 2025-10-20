# 🚀 Get Started in 60 Seconds

## Step 1: Get an OpenRouter API Key (30 seconds)

1. Go to [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Sign up or log in
3. Click "Create Key"
4. Copy your key (starts with `sk-or-v1-...`)

## Step 2: Configure (15 seconds)

Create a `.env` file:

```bash
echo "OPENROUTER_API_KEY=your_key_here" > .env
```

Or use the setup script:
```bash
./setup.sh
# Then edit .env and add your key
```

## Step 3: Run (15 seconds)

```bash
node src/index.js
```

That's it! 🎉

## Your First Conversation

Try these prompts:

```
You: What files do you see here?

You: Read the package.json file

You: Create a hello.js that prints "Hello SmartAgent!"

You: Run it! Wait... I'll do that
```

Then verify:
```bash
node hello.js
# Should print: Hello SmartAgent!
```

## Next Steps

1. **Learn more**: Read [INDEX.md](INDEX.md) for full documentation
2. **Try examples**: See [QUICKSTART.md](QUICKSTART.md) for more prompts
3. **Test it**: Follow [TESTING.md](TESTING.md) scenarios
4. **Understand it**: Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

## Troubleshooting

**"OPENROUTER_API_KEY is required"**
- Check your `.env` file exists
- Verify the key is set correctly (no quotes needed)

**"Command not found: node"**
- Install Node.js 18+ from [nodejs.org](https://nodejs.org)

**"Network error"**
- Check your internet connection
- Verify your API key is valid at [openrouter.ai](https://openrouter.ai)

## What Just Happened?

You created an AI agent that can:
- 📖 Read files
- 📋 List directories  
- ✏️ Create and edit files
- 🤖 Autonomously decide when to use each tool
- 💬 Remember conversation context

All in **396 lines of code** with **zero dependencies**!

## Tips for Best Results

1. **Be specific**: "Create fizzbuzz.js" > "write some code"
2. **Ask naturally**: Talk like you're messaging a colleague
3. **Trust it**: Let the agent decide which tools to use
4. **Verify**: Always check generated code before running

## Example Session

```
Chat with Claude (use 'ctrl-c' to quit)

You: Create a calculator.js with add and multiply functions

tool: edit_file({"path":"calculator.js","old_str":"","new_str":"..."})

Claude: I've created calculator.js with two functions:
- add(a, b) - adds two numbers
- multiply(a, b) - multiplies two numbers

You: Great! Now add a subtract function

tool: read_file({"path":"calculator.js"})
tool: edit_file({"path":"calculator.js","old_str":"...","new_str":"..."})

Claude: I've added the subtract function. Your calculator now has:
- add, multiply, and subtract functions.

You: ^C

Goodbye!
```

Ready to build? Type your first message! 🚀

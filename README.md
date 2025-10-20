# SmartAgent - A Code-Editing AI Agent

A simple yet powerful code-editing AI agent built with Node.js and OpenRouter. This agent can read, list, and edit files autonomously using Claude 3.7 Sonnet.

Inspired by the article [How to Build an Agent](https://ampcode.com/how-to-build-an-agent) by Thorsten Ball.

## Features

- 🤖 **Autonomous file operations** - Agent decides when to use tools
- 📖 **Read files** - View contents of any file
- 📋 **List directories** - Recursively list all files and folders
- ✏️ **Edit files** - Create and modify files using string replacement
- 🎨 **Colorized CLI** - Beautiful terminal interface
- ⚡ **Native fetch** - No external HTTP libraries needed

## Prerequisites

- Node.js 18+ (for native fetch support)
- pnpm package manager
- OpenRouter API key ([Get one here](https://openrouter.ai/keys))

## Installation

1. Clone this repository:
```bash
cd smartAgent
```

2. Install dependencies:
```bash
pnpm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Add your OpenRouter API key to `.env`:
```
OPENROUTER_API_KEY=your_key_here
```

## Usage

Start the agent:
```bash
pnpm start
```

Or with Node directly:
```bash
node src/index.js
```

### Example Commands

Try these prompts with the agent:

```
You: What files do you see in this directory?

You: Read the package.json file

You: Create a fizzbuzz.js file that I can run with Node.js

You: Edit fizzbuzz.js to only print numbers up to 15

You: Tell me about all the JavaScript files in the src directory
```

The agent will autonomously decide when to use its tools (read_file, list_files, edit_file) to complete your requests.

## How It Works

The agent operates on a simple loop:

1. **User Input** - You type a request
2. **LLM Processing** - Claude analyzes your request and available tools
3. **Tool Execution** - If needed, the agent executes tools (read/list/edit files)
4. **Response** - Claude responds with the results
5. **Repeat** - Loop continues for multi-turn conversations

### Architecture

```
src/
├── index.js          # CLI interface and main entry point
├── agent.js          # Core agent loop and tool execution
├── inference.js      # OpenRouter API client
└── tools/
    ├── index.js      # Tool registry
    ├── readFile.js   # Read file contents
    ├── listFiles.js  # List directory contents
    └── editFile.js   # Edit/create files
```

### Tool Definitions

Each tool has:
- **Name** - Identifier for the tool
- **Description** - Tells Claude when and how to use it
- **Parameters** - JSON schema defining expected inputs
- **Execute function** - Implementation that runs the tool

## Code Statistics

- **Total Lines**: ~430
- **External Dependencies**: 0 (uses only Node.js built-ins)
- **Tools**: 3 (read_file, list_files, edit_file)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `OPENROUTER_API_KEY` | Your OpenRouter API key | Required |
| `OPENROUTER_MODEL` | Model to use | `anthropic/claude-3.7-sonnet` |

## Limitations

- File operations are relative to the current directory
- No sandboxing - agent can modify any accessible files
- String replacement only (no line-based editing)
- No undo functionality

## Safety Notes

⚠️ **This agent can modify files on your system.** Always:
- Test in a safe directory first
- Keep backups of important files
- Use version control (git)
- Review the agent's actions

## License

MIT

## Credits

- Article: [How to Build an Agent](https://ampcode.com/how-to-build-an-agent) by Thorsten Ball
- Built with [OpenRouter](https://openrouter.ai)
- Powered by Claude 3.7 Sonnet

# Quick Start Guide

## Setup (30 seconds)

1. **Set your API key**:
   ```bash
   echo "OPENROUTER_API_KEY=your_key_here" > .env
   ```

2. **Run the agent**:
   ```bash
   node src/index.js
   ```

## Example Session

Here's what a typical conversation looks like:

```
Chat with Claude (use 'ctrl-c' to quit)

You: What files do you see in this directory?

tool: list_files({})

Claude: I can see several files and directories in the current directory:

1. Configuration files:
   - package.json - Node.js project configuration
   - .env.example - Environment variable template
   - .gitignore - Git ignore rules

2. Documentation:
   - README.md - Main documentation
   - plan.md - Implementation plan
   - QUICKSTART.md - This file

3. Source code:
   - src/ directory containing:
     - index.js - Main entry point
     - agent.js - Agent implementation
     - inference.js - OpenRouter client
     - tools/ - Tool implementations

Would you like me to examine any specific file?

You: Yes, read the package.json

tool: read_file({"path":"package.json"})

Claude: The package.json shows this is a Node.js ES module project named "smart-agent". 
It requires Node.js 18+ and uses native modules (no external dependencies). 
The entry point is src/index.js.

You: Create a hello.js file that prints "Hello from SmartAgent!"

tool: edit_file({"path":"hello.js","old_str":"","new_str":"console.log('Hello from SmartAgent!');\n"})

Claude: I've created a hello.js file that prints "Hello from SmartAgent!" 
You can run it with: node hello.js

You: ^C

Goodbye!
```

## Trying Different Prompts

### File Operations
- "List all JavaScript files in the src directory"
- "Read the agent.js file and explain what it does"
- "Create a test.txt file with some sample content"

### Code Generation
- "Create a fizzbuzz.js that I can run with Node.js"
- "Write a simple HTTP server in server.js"
- "Create a calculator.js with add, subtract, multiply, and divide functions"

### Code Editing
- "Edit hello.js to also print the current date"
- "Modify fizzbuzz.js to only print up to 20"
- "Add error handling to the code in test.js"

### Analysis
- "What's the structure of this project?"
- "Summarize all the tool implementations"
- "Explain how the agent works"

## Tips

1. **Be specific**: "Create a fizzbuzz.js" works better than "write code"
2. **Multi-step tasks**: The agent can chain tools automatically
3. **Natural language**: Talk to it like a colleague
4. **Check results**: Run the generated code to verify it works

## Troubleshooting

**"Error: OPENROUTER_API_KEY is required"**
- Set your API key in the .env file

**"Network error"**
- Check your internet connection
- Verify your API key is valid

**"Tool not found"**
- This is a bug - please check the code

**Files not being created**
- Check file permissions in your directory
- Verify the path is correct

## What's Happening Under the Hood

1. **You send a message** → Added to conversation history
2. **Sent to Claude** → With tool definitions attached
3. **Claude decides** → Whether to use tools or respond directly
4. **Tools execute** → If Claude requests them
5. **Results returned** → Back to Claude for final response
6. **Repeat** → For multi-turn conversations

The entire conversation history is maintained, allowing Claude to remember context across multiple exchanges.

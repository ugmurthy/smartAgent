# SmartAgent - Documentation Index

## 📖 Start Here

New to the project? Read in this order:

1. **[README.md](README.md)** - Overview, features, installation
2. **[QUICKSTART.md](QUICKSTART.md)** - Get running in 30 seconds
3. **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Technical details and statistics

## 📁 Documentation Files

### Getting Started
- **[README.md](README.md)** - Main documentation with features and installation
- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide with examples
- **[setup.sh](setup.sh)** - Automated setup script

### Technical Documentation
- **[plan.md](plan.md)** - Original implementation plan (7 phases)
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project summary with stats
- **[COMPARISON.md](COMPARISON.md)** - Go vs JavaScript implementation comparison
- **[TESTING.md](TESTING.md)** - Testing guide with 10 test scenarios

### Source Code
```
src/
├── index.js           # CLI interface (78 lines)
├── agent.js           # Agent loop (97 lines)
├── inference.js       # OpenRouter client (54 lines)
└── tools/
    ├── index.js       # Tool registry (9 lines)
    ├── readFile.js    # Read file tool (35 lines)
    ├── listFiles.js   # List files tool (55 lines)
    └── editFile.js    # Edit file tool (68 lines)
```

## 🎯 Quick Navigation

### I want to...

**...get started quickly**
→ [QUICKSTART.md](QUICKSTART.md)

**...understand the architecture**
→ [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) → Architecture section

**...see code examples**
→ [QUICKSTART.md](QUICKSTART.md) → Example Session

**...compare with Go version**
→ [COMPARISON.md](COMPARISON.md)

**...test the agent**
→ [TESTING.md](TESTING.md)

**...understand the implementation plan**
→ [plan.md](plan.md)

**...modify a tool**
→ `src/tools/[toolName].js`

**...change the LLM model**
→ Edit `.env` file, change `OPENROUTER_MODEL`

**...add a new tool**
1. Create `src/tools/newTool.js`
2. Add to `src/tools/index.js`
3. Follow existing tool pattern

## 📊 Project Statistics

| Metric | Value |
|--------|-------|
| Total Lines of Code | 396 |
| Source Files | 7 |
| Documentation Files | 8 |
| Tools Implemented | 3 |
| External Dependencies | 0 |
| Node.js Version Required | 18+ |

## 🗂️ File Purposes

### Configuration Files
- **package.json** - Node.js project configuration (ES modules)
- **.env.example** - Environment variables template
- **.gitignore** - Git ignore rules

### Documentation
- **README.md** - Main project documentation
- **QUICKSTART.md** - Quick start guide
- **plan.md** - Implementation plan
- **PROJECT_SUMMARY.md** - Project summary
- **COMPARISON.md** - Go vs JS comparison
- **TESTING.md** - Testing guide
- **INDEX.md** - This file
- **setup.sh** - Setup automation script

### Source Code

#### Core Files
- **src/index.js** - Entry point, CLI interface with readline
- **src/agent.js** - Agent class with conversation loop
- **src/inference.js** - OpenRouter API client with native fetch

#### Tools
- **src/tools/index.js** - Tool registry exports
- **src/tools/readFile.js** - Read file contents
- **src/tools/listFiles.js** - List directory contents recursively
- **src/tools/editFile.js** - Edit/create files with string replacement

## 🔄 Data Flow

```
User Input (CLI)
    ↓
Agent.run()
    ↓
OpenRouterClient.createChatCompletion()
    ↓
OpenRouter API (Claude 3.7)
    ↓
Response (text or tool_calls)
    ↓
    ├─→ Text: Display to user
    └─→ Tool Call: Agent.executeTool()
           ↓
        Tool execution (read/list/edit)
           ↓
        Result sent back to API
           ↓
        Final response
```

## 🎓 Learning Path

### For Beginners
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Run the agent with simple prompts
3. Read [README.md](README.md) for features
4. Check [TESTING.md](TESTING.md) Test Scenarios 1-5

### For Developers
1. Read [plan.md](plan.md) for architecture decisions
2. Study [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. Read source code in order:
   - `src/inference.js` (API client)
   - `src/tools/*.js` (Tool implementations)
   - `src/agent.js` (Core logic)
   - `src/index.js` (CLI wrapper)
4. Read [COMPARISON.md](COMPARISON.md) for API differences

### For Contributors
1. Complete "For Developers" path above
2. Read [TESTING.md](TESTING.md) completely
3. Run all manual tests
4. Understand tool definition format
5. Review error handling patterns

## 🔍 Code Walkthrough

### 1. Application Starts (src/index.js)
```javascript
main()
  → Creates OpenRouterClient
  → Creates Agent with tools
  → Sets up readline for CLI
  → Calls agent.run()
```

### 2. Agent Loop (src/agent.js)
```javascript
run()
  → Gets user input
  → Sends to OpenRouter
  → Receives response
  → If tool_calls: Execute tools
  → If text: Display to user
  → Loop continues
```

### 3. Tool Execution (src/agent.js)
```javascript
executeTool()
  → Looks up tool in registry
  → Parses JSON arguments
  → Calls tool.execute(args)
  → Returns result to conversation
```

### 4. API Call (src/inference.js)
```javascript
createChatCompletion()
  → Builds request body
  → Adds tools if provided
  → Calls OpenRouter API
  → Returns assistant message
```

## 🛠️ Customization Guide

### Change Model
Edit `.env`:
```bash
OPENROUTER_MODEL=openai/gpt-4-turbo
# or
OPENROUTER_MODEL=google/gemini-pro
```

### Add New Tool
Create `src/tools/myTool.js`:
```javascript
export const myTool = {
  definition: {
    type: 'function',
    function: {
      name: 'my_tool',
      description: '...',
      parameters: {...}
    }
  },
  execute: async (args) => {
    // Implementation
    return result;
  }
};
```

Add to `src/tools/index.js`:
```javascript
import { myTool } from './myTool.js';
export const tools = [readFileTool, listFilesTool, editFileTool, myTool];
```

### Modify CLI Colors
Edit `src/index.js` COLORS object:
```javascript
const COLORS = {
  reset: '\x1b[0m',
  blue: '\x1b[94m',    // User
  yellow: '\x1b[93m',  // Claude
  green: '\x1b[92m',   // Tools
  red: '\x1b[91m',     // Errors
};
```

## 📚 Additional Resources

### External Links
- [OpenRouter Documentation](https://openrouter.ai/docs)
- [OpenAI Tool Calling Guide](https://platform.openai.com/docs/guides/function-calling)
- [Node.js Fetch API](https://nodejs.org/dist/latest-v18.x/docs/api/globals.html#fetch)
- [Original Article](https://ampcode.com/how-to-build-an-agent)

### Related Topics
- Tool use / Function calling in LLMs
- Agentic AI systems
- OpenAI API format
- Claude 3.7 Sonnet capabilities
- OpenRouter vs direct API access

## ❓ FAQ

**Q: Why OpenRouter instead of Anthropic directly?**
A: Flexibility to use any model, standardized API format, easier billing

**Q: Why no external dependencies?**
A: Keep it simple, use Node.js built-ins, easier to understand

**Q: Can I use a different model?**
A: Yes! Change `OPENROUTER_MODEL` in .env to any supported model

**Q: How do I add streaming?**
A: Modify `inference.js` to handle SSE streaming responses

**Q: Is this production-ready?**
A: It's a working prototype. Add error handling, logging, and security for production

**Q: Can I run this on Deno/Bun?**
A: Probably! Both support ES modules and fetch. May need minor adjustments

## 🚀 Next Steps

After understanding the codebase:

1. **Run it**: Follow QUICKSTART.md
2. **Test it**: Complete TESTING.md scenarios
3. **Modify it**: Add a custom tool
4. **Extend it**: Add bash execution, web search, etc.
5. **Deploy it**: Add to your workflow

## 📝 Version History

- **v1.0.0** - Initial implementation
  - OpenRouter client
  - 3 tools (read, list, edit)
  - CLI interface
  - Complete documentation

---

**Built with ❤️ following [How to Build an Agent](https://ampcode.com/how-to-build-an-agent)**

Last updated: October 2025

# Implementation Plan: Code-Editing Agent in JavaScript/Node.js

## Overview
Build a code-editing AI agent in JavaScript/Node.js that uses OpenRouter API instead of Anthropic SDK directly. The agent will have tool-calling capabilities to read, list, and edit files.

## Tech Stack
- **Runtime**: Node.js (v18+)
- **Package Manager**: pnpm
- **LLM Provider**: OpenRouter (using Claude 3.7 Sonnet)
- **Dependencies**:
  - OpenRouter-compatible HTTP client (axios or native fetch)
  - readline for CLI interaction
  - fs/promises for file operations

## Project Structure
```
smartAgent/
├── package.json
├── .env.example
├── .gitignore
├── src/
│   ├── index.js          # Main entry point with CLI loop
│   ├── agent.js          # Agent class with conversation management
│   ├── inference.js      # OpenRouter API client
│   ├── tools/
│   │   ├── index.js      # Tool registry
│   │   ├── readFile.js   # read_file tool
│   │   ├── listFiles.js  # list_files tool
│   │   └── editFile.js   # edit_file tool
│   └── utils/
│       └── schema.js     # JSON schema generation helpers
└── README.md
```

## Implementation Phases

### Phase 1: Project Setup
**Files**: package.json, .env.example, .gitignore
- [x] Initialize pnpm project
- [x] Set up basic dependencies (no external LLM SDK needed)
- [x] Configure environment variables for OPENROUTER_API_KEY
- [x] Create basic project structure

### Phase 2: OpenRouter Client
**Files**: src/inference.js
- [ ] Implement OpenRouter API client using native fetch/axios
- [ ] Handle chat completions endpoint (https://openrouter.ai/api/v1/chat/completions)
- [ ] Support tool definitions in messages
- [ ] Handle streaming (optional) or non-streaming responses
- [ ] Error handling and retry logic

### Phase 3: Core Agent Structure
**Files**: src/agent.js
- [ ] Create Agent class
- [ ] Implement conversation state management (message history)
- [ ] Implement main run loop:
  - Read user input
  - Send to OpenRouter with tool definitions
  - Handle text responses
  - Detect and execute tool calls
  - Send tool results back to model
- [ ] Handle tool execution delegation

### Phase 4: Tool Implementation
**Files**: src/tools/*.js

#### Tool: read_file
- [ ] Define tool schema (name, description, input schema)
- [ ] Implement file reading with fs.promises.readFile
- [ ] Handle errors (file not found, permission denied)
- [ ] Return file contents as string

#### Tool: list_files
- [ ] Define tool schema
- [ ] Implement directory traversal with fs.promises.readdir
- [ ] Recursive file listing
- [ ] Mark directories with trailing slash
- [ ] Return JSON array of file paths

#### Tool: edit_file
- [ ] Define tool schema (path, old_str, new_str)
- [ ] Implement string replacement logic
- [ ] Handle file creation if doesn't exist
- [ ] Handle directory creation for new files
- [ ] Validate old_str exists before replacing
- [ ] Return success/error status

### Phase 5: CLI Interface
**Files**: src/index.js
- [ ] Set up readline interface for user input
- [ ] Implement colored console output (user, agent, tool calls)
- [ ] Handle graceful exit (Ctrl+C)
- [ ] Display tool execution in real-time
- [ ] Initialize and run agent

### Phase 6: Tool Registry & Schema
**Files**: src/tools/index.js, src/utils/schema.js
- [ ] Create tool registry system
- [ ] Map tool names to functions
- [ ] Generate JSON schemas for OpenRouter format
- [ ] Export tool definitions array

### Phase 7: Testing & Polish
- [ ] Test with simple file operations
- [ ] Test multi-turn conversations
- [ ] Test tool chaining (list then read)
- [ ] Test file editing and creation
- [ ] Add error handling and validation
- [ ] Create README with usage instructions

## Key Differences from Go Implementation

### API Format
OpenRouter uses OpenAI-compatible format:
```javascript
{
  model: "anthropic/claude-3.7-sonnet",
  messages: [...],
  tools: [{
    type: "function",
    function: {
      name: "read_file",
      description: "...",
      parameters: { /* JSON Schema */ }
    }
  }]
}
```

### Tool Call Response Format
OpenRouter returns tool calls in this format:
```javascript
{
  role: "assistant",
  content: null,
  tool_calls: [{
    id: "call_xxx",
    type: "function",
    function: {
      name: "read_file",
      arguments: '{"path":"main.js"}'
    }
  }]
}
```

### Tool Result Format
We respond with:
```javascript
{
  role: "tool",
  tool_call_id: "call_xxx",
  content: "file contents here..."
}
```

## Environment Variables
```
OPENROUTER_API_KEY=your_api_key_here
OPENROUTER_MODEL=anthropic/claude-3.7-sonnet (default)
```

## Testing Plan
1. Basic chat without tools
2. Single tool call (read_file)
3. Multiple tool calls in sequence
4. Tool chaining (list_files → read_file)
5. File editing
6. File creation with nested directories
7. Error handling (missing files, invalid paths)

## Success Criteria
- [ ] Agent can hold multi-turn conversations
- [ ] Agent autonomously decides when to use tools
- [ ] All three tools work correctly
- [ ] Agent can create, read, and edit files
- [ ] Handles errors gracefully
- [ ] Clean CLI interface with colored output
- [ ] Under 500 lines of code total

## Estimated Lines of Code
- inference.js: ~80 lines
- agent.js: ~120 lines
- index.js: ~50 lines
- tools/*.js: ~150 lines (50 each)
- utils/schema.js: ~30 lines
- **Total**: ~430 lines

## Next Steps
1. Run `pnpm init` to create package.json
2. Install dependencies
3. Create .env file with OPENROUTER_API_KEY
4. Start with Phase 2 (OpenRouter client)
5. Build incrementally, testing each phase

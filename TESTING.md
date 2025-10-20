# Testing Guide

## Pre-flight Checklist

Before running the agent, verify:

```bash
# 1. Node.js version (must be 18+)
node --version
# Should show v18.x.x or higher

# 2. All files have valid syntax
for file in src/*.js src/tools/*.js; do 
  node --check "$file" && echo "✓ $file" || echo "✗ $file FAILED"
done

# 3. Environment variable is set
test -f .env && echo "✓ .env exists" || echo "✗ .env missing"

# 4. API key is set
grep -q "OPENROUTER_API_KEY=sk-" .env && echo "✓ API key set" || echo "⚠ Check API key"
```

## Manual Testing Scenarios

### Test 1: Basic Conversation (No Tools)
**Goal**: Verify basic chat works without tool calls

```
You: Hello! Can you introduce yourself?

Expected: Claude responds with text (no tool calls)
Status: [ ] Pass [ ] Fail
```

### Test 2: Read File Tool
**Goal**: Verify file reading works

Setup:
```bash
echo "Hello World" > test-file.txt
```

Test:
```
You: What's in test-file.txt?

Expected: 
- tool: read_file({"path":"test-file.txt"})
- Claude: The file contains "Hello World"
Status: [ ] Pass [ ] Fail
```

### Test 3: List Files Tool
**Goal**: Verify directory listing works

```
You: What files do you see in this directory?

Expected:
- tool: list_files({})
- Claude: Lists files including package.json, README.md, etc.
Status: [ ] Pass [ ] Fail
```

### Test 4: Create New File
**Goal**: Verify file creation works

```
You: Create a hello.js that prints "Hello SmartAgent!"

Expected:
- tool: edit_file({"path":"hello.js","old_str":"","new_str":"console.log..."})
- Claude: File created successfully message
- Verify: node hello.js (should print message)
Status: [ ] Pass [ ] Fail
```

### Test 5: Edit Existing File
**Goal**: Verify file editing works

Setup:
```bash
echo "console.log('Version 1');" > version.js
```

Test:
```
You: Edit version.js to change "Version 1" to "Version 2"

Expected:
- tool: read_file({"path":"version.js"})
- tool: edit_file({...old_str: "Version 1", new_str: "Version 2"...})
- Claude: Successfully edited message
- Verify: node version.js (should print "Version 2")
Status: [ ] Pass [ ] Fail
```

### Test 6: Tool Chaining
**Goal**: Verify multiple tools used in sequence

```
You: Tell me about all the JavaScript files in src/tools/

Expected:
- tool: list_files({"path":"src/tools"})
- tool: read_file({"path":"src/tools/readFile.js"})
- tool: read_file({"path":"src/tools/listFiles.js"})
- tool: read_file({"path":"src/tools/editFile.js"})
- Claude: Summary of all tool files
Status: [ ] Pass [ ] Fail
```

### Test 7: Error Handling - File Not Found
**Goal**: Verify error handling works

```
You: Read the file nonexistent.txt

Expected:
- tool: read_file({"path":"nonexistent.txt"})
- Error message displayed
- Claude: Explains file doesn't exist
Status: [ ] Pass [ ] Fail
```

### Test 8: Multi-turn Conversation
**Goal**: Verify conversation memory works

```
You: Create a file called memory-test.txt with the word "banana"
Claude: [creates file]

You: Now change it to "apple"
Expected: Claude should know which file to edit without asking
Status: [ ] Pass [ ] Fail
```

### Test 9: Complex Task - FizzBuzz
**Goal**: Verify end-to-end code generation

```
You: Create fizzbuzz.js that I can run with Node.js. It should print fizzbuzz for numbers 1-15.

Expected:
- tool: edit_file to create fizzbuzz.js
- Claude: Explains what it created
- Verify: node fizzbuzz.js (should work correctly)
Status: [ ] Pass [ ] Fail
```

### Test 10: Nested Directory Creation
**Goal**: Verify directory creation works

```
You: Create test/deep/nested/file.txt with content "success"

Expected:
- tool: edit_file({"path":"test/deep/nested/file.txt",...})
- Directories created automatically
- Verify: cat test/deep/nested/file.txt
Status: [ ] Pass [ ] Fail
```

## Automated Testing (Future)

Create a test runner:

```javascript
// test-runner.js
import { OpenRouterClient } from './src/inference.js';
import { Agent } from './src/agent.js';
import { tools } from './src/tools/index.js';

const tests = [
  {
    name: 'Basic chat',
    input: 'Say hello',
    expectToolCalls: false
  },
  {
    name: 'Read file',
    setup: async () => writeFile('test.txt', 'data'),
    input: 'What is in test.txt?',
    expectToolCalls: true,
    expectTools: ['read_file']
  },
  // ... more tests
];

// Run all tests
for (const test of tests) {
  console.log(`Running: ${test.name}`);
  // Execute and verify
}
```

## Performance Benchmarks

Track these metrics:

| Metric | Target | Actual | Notes |
|--------|--------|--------|-------|
| Cold start | <500ms | ___ | First run |
| Warm start | <100ms | ___ | Subsequent runs |
| Simple query | <2s | ___ | No tools |
| Single tool | <3s | ___ | One tool call |
| Tool chain | <5s | ___ | Multiple tools |
| Memory usage | <50MB | ___ | At runtime |

## Error Scenarios to Test

### Network Errors
```bash
# Disable network
# Run agent
# Expected: Clear error message about network
```

### Invalid API Key
```bash
export OPENROUTER_API_KEY="invalid"
node src/index.js
# Expected: Clear error message about API key
```

### Missing .env
```bash
mv .env .env.backup
node src/index.js
# Expected: Error message explaining missing API key
```

### File Permission Errors
```bash
touch readonly.txt
chmod 000 readonly.txt
# Then ask agent to read it
# Expected: Permission denied error handled gracefully
```

## Integration Testing

### With Real Files
1. Create a small project with multiple files
2. Ask agent to analyze structure
3. Ask agent to make modifications
4. Verify changes are correct

### With Code Generation
1. Ask agent to create a working program
2. Run the program
3. Verify output matches requirements
4. Ask for modifications
5. Verify modifications work

## Regression Testing

Before any changes:
1. Run all manual tests above
2. Document results
3. Make changes
4. Re-run all tests
5. Compare results

## Test Cleanup

After testing:
```bash
# Remove test files
rm -f test-file.txt hello.js version.js fizzbuzz.js memory-test.txt
rm -rf test/

# Reset environment
git checkout .
```

## Continuous Testing Checklist

- [ ] All files pass syntax check
- [ ] Basic conversation works
- [ ] Each tool works independently
- [ ] Tools chain correctly
- [ ] Errors handled gracefully
- [ ] File creation works
- [ ] File editing works
- [ ] Directory creation works
- [ ] Multi-turn conversation works
- [ ] Complex tasks complete successfully

## Known Limitations

Document any issues found:

1. **String replacement limitations**: Large files may have performance issues
2. **No undo**: File changes are permanent
3. **No preview**: Changes applied immediately
4. **Memory**: Long conversations may exceed context limits
5. **Rate limits**: OpenRouter may have rate limits

## Success Criteria

Agent is production-ready when:
- ✅ All 10 manual tests pass
- ✅ Error handling works for all scenarios
- ✅ Performance meets targets
- ✅ No syntax errors
- ✅ Documentation complete
- ✅ Code reviewed

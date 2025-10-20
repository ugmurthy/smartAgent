import { createInterface } from 'readline';
import { OpenRouterClient } from './inference.js';
import { Agent } from './agent.js';
import { tools } from './tools/index.js';

const COLORS = {
  reset: '\x1b[0m',
  blue: '\x1b[94m',
  yellow: '\x1b[93m',
  green: '\x1b[92m',
  red: '\x1b[91m',
};

function colorize(text, color) {
  return `${color}${text}${COLORS.reset}`;
}

async function main() {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.OPENROUTER_MODEL || 'anthropic/claude-3.7-sonnet';

  if (!apiKey) {
    console.error(colorize('Error: OPENROUTER_API_KEY environment variable is not set', COLORS.red));
    console.error('Please set it in your environment or create a .env file');
    process.exit(1);
  }

  const client = new OpenRouterClient(apiKey, model);
  const agent = new Agent(client, tools);

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: colorize('You: ', COLORS.blue),
  });

  console.log("Chat with Claude (use 'ctrl-c' to quit)\n");

  const getUserMessage = () => {
    return new Promise((resolve) => {
      rl.question(colorize('You: ', COLORS.blue), (answer) => {
        if (!answer || answer.trim() === '') {
          resolve(null);
        } else {
          resolve(answer.trim());
        }
      });
    });
  };

  const onAssistantMessage = (content) => {
    console.log(colorize('Claude: ', COLORS.yellow) + content + '\n');
  };

  const onToolCall = (toolName, args, error, isError) => {
    if (isError) {
      console.log(colorize(`tool: ${toolName}(${args}) - ERROR: ${error}`, COLORS.red) + '\n');
    } else {
      console.log(colorize(`tool: ${toolName}(${args})`, COLORS.green) + '\n');
    }
  };

  rl.on('SIGINT', () => {
    console.log('\n\nGoodbye!');
    process.exit(0);
  });

  try {
    await agent.run(getUserMessage, onAssistantMessage, onToolCall);
  } catch (error) {
    console.error(colorize(`Error: ${error.message}`, COLORS.red));
    process.exit(1);
  } finally {
    rl.close();
  }
}

main();

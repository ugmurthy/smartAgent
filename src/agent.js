export class Agent {
  constructor(client, tools = []) {
    this.client = client;
    this.tools = tools;
    this.conversation = [];
    this.toolRegistry = new Map();
    
    for (const tool of tools) {
      this.toolRegistry.set(tool.definition.function.name, tool.execute);
    }
  }

  async run(getUserMessage, onAssistantMessage, onToolCall) {
    let waitingForUser = true;

    while (true) {
      if (waitingForUser) {
        const userInput = await getUserMessage();
        if (userInput === null) {
          break;
        }

        this.conversation.push({
          role: 'user',
          content: userInput,
        });
      }

      const toolDefinitions = this.tools.map(t => t.definition);
      const assistantMessage = await this.client.createChatCompletion(
        this.conversation,
        toolDefinitions
      );

      this.conversation.push(assistantMessage);

      if (assistantMessage.content) {
        onAssistantMessage(assistantMessage.content);
      }

      if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
        waitingForUser = false;

        const toolResults = [];
        for (const toolCall of assistantMessage.tool_calls) {
          const result = await this.executeTool(
            toolCall.id,
            toolCall.function.name,
            toolCall.function.arguments,
            onToolCall
          );
          toolResults.push(result);
        }

        for (const toolResult of toolResults) {
          this.conversation.push(toolResult);
        }
      } else {
        waitingForUser = true;
      }
    }
  }

  async executeTool(toolCallId, toolName, argumentsJson, onToolCall) {
    const toolFunction = this.toolRegistry.get(toolName);
    
    if (!toolFunction) {
      const errorMsg = `Tool '${toolName}' not found`;
      onToolCall(toolName, argumentsJson, errorMsg, true);
      return {
        role: 'tool',
        tool_call_id: toolCallId,
        content: errorMsg,
      };
    }

    try {
      const args = JSON.parse(argumentsJson);
      onToolCall(toolName, argumentsJson, null, false);
      
      const result = await toolFunction(args);
      return {
        role: 'tool',
        tool_call_id: toolCallId,
        content: result,
      };
    } catch (error) {
      const errorMsg = `Error executing ${toolName}: ${error.message}`;
      onToolCall(toolName, argumentsJson, errorMsg, true);
      return {
        role: 'tool',
        tool_call_id: toolCallId,
        content: errorMsg,
      };
    }
  }
}

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export class OpenRouterClient {
  constructor(apiKey, model = 'anthropic/claude-3.7-sonnet') {
    if (!apiKey) {
      throw new Error('OPENROUTER_API_KEY is required');
    }
    this.apiKey = apiKey;
    this.model = model;
  }

  async createChatCompletion(messages, tools = []) {
    const requestBody = {
      model: this.model,
      messages: messages,
      max_tokens: 4096,
    };

    if (tools.length > 0) {
      requestBody.tools = tools;
    }

    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
          'HTTP-Referer': 'https://github.com/smartagent',
          'X-Title': 'SmartAgent',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenRouter API error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      
      if (!data.choices || data.choices.length === 0) {
        throw new Error('No response from OpenRouter API');
      }

      return data.choices[0].message;
    } catch (error) {
      if (error.message.includes('fetch')) {
        throw new Error(`Network error: ${error.message}`);
      }
      throw error;
    }
  }
}

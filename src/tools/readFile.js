import { readFile } from 'fs/promises';

export const readFileTool = {
  definition: {
    type: 'function',
    function: {
      name: 'read_file',
      description: 'Read the contents of a given relative file path. Use this when you want to see what\'s inside a file. Do not use this with directory names.',
      parameters: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'The relative path of a file in the working directory.',
          },
        },
        required: ['path'],
      },
    },
  },
  execute: async (args) => {
    try {
      const content = await readFile(args.path, 'utf-8');
      return content;
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error(`File not found: ${args.path}`);
      }
      if (error.code === 'EISDIR') {
        throw new Error(`Path is a directory, not a file: ${args.path}`);
      }
      throw error;
    }
  },
};

import { readFile, writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';

async function createNewFile(filePath, content) {
  const dir = dirname(filePath);
  
  if (dir !== '.') {
    await mkdir(dir, { recursive: true });
  }
  
  await writeFile(filePath, content, 'utf-8');
  return `Successfully created file ${filePath}`;
}

export const editFileTool = {
  definition: {
    type: 'function',
    function: {
      name: 'edit_file',
      description: `Make edits to a text file.

Replaces 'old_str' with 'new_str' in the given file. 'old_str' and 'new_str' MUST be different from each other.

If the file specified with path doesn't exist, it will be created.`,
      parameters: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'The path to the file',
          },
          old_str: {
            type: 'string',
            description: 'Text to search for - must match exactly and must only have one match exactly',
          },
          new_str: {
            type: 'string',
            description: 'Text to replace old_str with',
          },
        },
        required: ['path', 'old_str', 'new_str'],
      },
    },
  },
  execute: async (args) => {
    if (!args.path || args.old_str === args.new_str) {
      throw new Error('Invalid input parameters');
    }

    try {
      const content = await readFile(args.path, 'utf-8');
      
      if (args.old_str && !content.includes(args.old_str)) {
        throw new Error('old_str not found in file');
      }

      const newContent = content.replaceAll(args.old_str, args.new_str);
      await writeFile(args.path, newContent, 'utf-8');
      
      return 'OK';
    } catch (error) {
      if (error.code === 'ENOENT' && args.old_str === '') {
        return await createNewFile(args.path, args.new_str);
      }
      throw error;
    }
  },
};

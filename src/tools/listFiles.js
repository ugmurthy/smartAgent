import { readdir, stat } from 'fs/promises';
import { join, relative } from 'path';

async function walkDirectory(dir, baseDir) {
  const files = [];
  const entries = await readdir(dir);

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stats = await stat(fullPath);
    const relativePath = relative(baseDir, fullPath);

    if (stats.isDirectory()) {
      files.push(relativePath + '/');
      const subFiles = await walkDirectory(fullPath, baseDir);
      files.push(...subFiles);
    } else {
      files.push(relativePath);
    }
  }

  return files;
}

export const listFilesTool = {
  definition: {
    type: 'function',
    function: {
      name: 'list_files',
      description: 'List files and directories at a given path. If no path is provided, lists files in the current directory.',
      parameters: {
        type: 'object',
        properties: {
          path: {
            type: 'string',
            description: 'Optional relative path to list files from. Defaults to current directory if not provided.',
          },
        },
        required: [],
      },
    },
  },
  execute: async (args) => {
    try {
      const targetDir = args.path || '.';
      const files = await walkDirectory(targetDir, targetDir);
      return JSON.stringify(files);
    } catch (error) {
      if (error.code === 'ENOENT') {
        throw new Error(`Directory not found: ${args.path || '.'}`);
      }
      throw error;
    }
  },
};

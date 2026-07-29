import { code } from '@sweep/code'
import { tool, tools } from '@sweep/tools'

const repositoryPath = {
  type: 'string',
  minLength: 1,
  maxLength: 512,
  pattern: '^(?!/)(?!.*(?:^|/)\\.\\.(?:/|$))[^\\u0000]+$',
} as const

export const orient = tool({
  description: 'Find bounded Hono-relevant repository context for a focused engineering question.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: { type: 'string', minLength: 1, maxLength: 500 },
      paths: {
        type: 'array',
        items: repositoryPath,
        minItems: 1,
        maxItems: 8,
      },
      limit: { type: 'integer', minimum: 1, maximum: 20 },
    },
    required: ['query'],
  },
  run: async (input) => code.orient(input),
})

export const searchPaths = tool({
  description: 'Search bounded repository-relative Hono paths by a focused path query.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: { type: 'string', minLength: 1, maxLength: 256 },
      limit: { type: 'integer', minimum: 1, maximum: 100 },
    },
    required: ['query'],
  },
  run: async (input) => code.searchPaths(input),
})

export const searchText = tool({
  description: 'Search bounded Hono source text within repository-relative paths.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: { type: 'string', minLength: 1, maxLength: 500 },
      paths: {
        type: 'array',
        items: repositoryPath,
        minItems: 1,
        maxItems: 8,
      },
      limit: { type: 'integer', minimum: 1, maximum: 100 },
    },
    required: ['query'],
  },
  run: async (input) => code.searchText(input),
})

export const read = tool({
  description: 'Read one bounded repository-relative Hono source path.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      path: repositoryPath,
      startLine: { type: 'integer', minimum: 1, maximum: 1000000 },
      endLine: { type: 'integer', minimum: 1, maximum: 1000000 },
    },
    required: ['path'],
  },
  run: async (input) => code.read(input),
})

export default tools({ orient, searchPaths, searchText, read })

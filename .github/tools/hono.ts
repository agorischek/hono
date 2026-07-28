import { code } from '@sweep/code'
import { tools } from '@sweep/tools'

const querySchema = {
  type: 'string',
  minLength: 1,
  maxLength: 500,
} as const

const repositoryPathSchema = {
  type: 'string',
  minLength: 1,
  maxLength: 500,
  pattern: '^(?!/)(?!.*(?:^|/)\\.\\.(?:/|$)).+$',
  description: 'A path relative to the Hono repository root.',
} as const

const resultLimitSchema = {
  type: 'integer',
  minimum: 1,
  maximum: 50,
  default: 20,
} as const

const orient = {
  description: 'Find bounded repository context relevant to a Hono development question.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: {
        ...querySchema,
        description: 'A specific Hono concept, behavior, or implementation to orient around.',
      },
      limit: resultLimitSchema,
    },
    required: ['query'],
  },
  run: async (input) => code.orient(input),
}

const searchPaths = {
  description: 'Search bounded repository-relative paths in the Hono repository.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: {
        ...querySchema,
        description: 'A repository-relative path substring, prefix, exact path, or glob.',
      },
      mode: {
        type: 'string',
        enum: ['contains', 'prefix', 'exact', 'glob'],
        default: 'contains',
      },
      caseSensitive: {
        type: 'boolean',
        default: false,
      },
      limit: resultLimitSchema,
    },
    required: ['query'],
  },
  run: async (input) => code.searchPaths(input),
}

const searchText = {
  description: 'Search bounded source text in the Hono repository.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      query: {
        ...querySchema,
        description: 'A literal string or bounded regular expression to find in Hono source.',
      },
      mode: {
        type: 'string',
        enum: ['literal', 'regex'],
        default: 'literal',
      },
      caseSensitive: {
        type: 'boolean',
        default: false,
      },
      limit: resultLimitSchema,
    },
    required: ['query'],
  },
  run: async (input) => code.searchText(input),
}

const read = {
  description: 'Read one repository-relative Hono source file.',
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      path: repositoryPathSchema,
    },
    required: ['path'],
  },
  run: async (input) => code.read(input),
}

export default tools({ orient, searchPaths, searchText, read })

import type { IGraphQLConfig } from 'graphql-config';

import 'dotenv/config';

const headers = { Authorization: `Bearer ${process.env.INTROSPECTION_TOKEN}` };

const config: IGraphQLConfig = {
  schema: 'schema.graphql',
  documents: 'schema.graphql',
  schemaPath: 'schema.graphql',
  extensions: {
    endpoints: {
      default: {
        url: `http://localhost:8080/graphql`,
        introspect: true,
        headers,
      },
      local: {
        url: `http://localhost:8080/graphql`,
        introspect: true,
        headers,
      },
    },
  },
};

export default config;

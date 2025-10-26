import { ApolloClient, from as apf, HttpLink, InMemoryCache } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { registerApolloClient } from '@apollo/client-integration-nextjs';

const authLink = setContext((_, { headers }) => ({
  headers: { 'Accept-Language': 'mn', authorization: `Bearer ${process.env.JWT}`, ...headers },
}));

export const { getClient } = registerApolloClient(
  () =>
    new ApolloClient({
      cache: new InMemoryCache(),
      link: apf([authLink.concat(new HttpLink({ uri: `${process.env.NEXT_PUBLIC_HOST}/graphql` }))]),
    }),
);

'use client';

import React from 'react';
import { ApolloLink, from as ApolloFrom, HttpLink, NormalizedCacheObject } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import { getMainDefinition, relayStylePagination } from '@apollo/client/utilities';
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
  SSRMultipartLink,
} from '@apollo/client-integration-nextjs';
import createUploadLink from 'apollo-upload-client/createUploadLink.mjs';
import Cookie from 'js-cookie';

// for graphql websocket subscriptions
// import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
// import { createClient } from 'graphql-ws';
import { userTokenField } from '@/config/constants';

// import { WebSocketLink } from '@apollo/client/link/ws';
// import { DefinitionNode } from 'graphql/language';
import {
  AssertionFLow,
  CredentialsFlow,
  OAuth2Token,
  oauthAdmin,
  oauthBuyer,
  oauthSeller,
  OwnerFlow,
  Scopes,
} from '../oauth2';
import { loadDevMessages, loadErrorMessages } from "@apollo/client/dev";
import { notification } from 'antd'

let ownerFlow: OwnerFlow | undefined;
let assertionFlow: AssertionFLow | undefined;
let credentialsFlow: CredentialsFlow | undefined;
let currentScope: Scopes | undefined;

let token: OAuth2Token | null = null;
const CLIENT_TOKEN_KEY = 'cs.t';

function initializeScope() {
  if (typeof window === 'undefined') return;

  const pathname = window.location.pathname;

  if (pathname.startsWith('/buyer') || pathname === '/') {
    currentScope = 'buyer';
  } else if (pathname.startsWith('/seller')) {
    currentScope = 'seller';
  } else if (pathname.startsWith('/admin')) {
    currentScope = 'admin';
  }
}


function parseToken(json?: string | null) {
  if (!json) return;
  try {
    const parsed = JSON.parse(json);
    if (currentScope === 'buyer') {
      token = oauthBuyer.createToken({
        access_token: parsed.accessToken,
        token_type: parsed.tokenType,
        refresh_token: parsed.refreshToken,
        expires: parsed.expires,
      })
    }
    if (currentScope === 'seller') {
      token = oauthSeller.createToken({
        access_token: parsed.accessToken,
        token_type: parsed.tokenType,
        refresh_token: parsed.refreshToken,
      })
    }
    if (currentScope === 'admin') {
      token = oauthAdmin.createToken({
        access_token: parsed.accessToken,
        token_type: parsed.tokenType,
        refresh_token: parsed.refreshToken,
      })
    }
  } catch (e) {
    console.log('parse token error', e)
    /*ignore*/
  }
}

const tokenString = Cookie.get(userTokenField) || Cookie.get(CLIENT_TOKEN_KEY);

initializeScope();
parseToken(tokenString);

function saveToken(newToken?: OAuth2Token) {
  if (!newToken) return;
  token = newToken;
  Cookie.set(
    typeof newToken.refreshToken === 'undefined' ? CLIENT_TOKEN_KEY : userTokenField,
    JSON.stringify({
      accessToken: newToken.accessToken,
      refreshToken: newToken.refreshToken,
      tokenType: newToken.tokenType,
      expires: newToken.expires,
    }),
  );
  return newToken;
}

async function rotateToken() {
  if (!credentialsFlow) {
    if (currentScope === 'buyer') {
      credentialsFlow = new CredentialsFlow(oauthBuyer);
    } else if (currentScope === 'seller') {
      credentialsFlow = new CredentialsFlow(oauthSeller);
    } else if (currentScope === 'admin') {
      credentialsFlow = new CredentialsFlow(oauthAdmin);
    }
  }

  // If no token exists, get a new one using credentials flow
  if (!token) {
    if (!credentialsFlow) {
      console.error('No credentials flow available and no token exists');
      return undefined;
    }
    return credentialsFlow.getToken().then(saveToken);
  }
  // If token is not expired, return it
  if (!token.expired()) return token;


  if (token.refreshToken) {
    return token
      .refresh()
      .then(saveToken)
      .catch((err) => {
        console.error('Token refresh error:', err);
        if (err === 'invalid refresh token') {
          Cookie.remove(userTokenField);
          Cookie.remove(CLIENT_TOKEN_KEY);
          token = null;
          if (typeof window !== 'undefined') {
            window.location.reload();
          }
        }
        throw err;
      });
  }

  if (!credentialsFlow) {
    console.error('No credentials flow available for token rotation');
    return undefined;
  }
  return credentialsFlow.getToken().then(saveToken);
}

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors)
    graphQLErrors.forEach(({ message: msg }) => {
      notification.open({ message: msg, type: 'error', duration: 5 });

      console.error(`[GraphQL error]`, msg);
    });
  if (networkError) {
    // message.error(`[Network error]: ${networkError}`);

    console.error(`[Network error]: ${ networkError }`);
  }
});

const authLink = setContext((_, { headers }) =>
  rotateToken()
    .then((t) => {
      if (!t) {
        console.warn('No token available');
        return {
          headers: {
            ...headers,
            'Accept-Language': 'mn',
          },
        };
      }
      return {
        headers: {
          ...headers,
          'Accept-Language': 'mn',
          authorization: `Bearer ${ t.accessToken }`,
        },
      };
    })
    .catch((error) => {
      console.error('Rotate token error:', error);
      // Return headers without authorization
      return {
        headers: {
          ...headers,
          'Accept-Language': 'mn',
        },
      };
    }),
);

function generateLinks() {
  // const wsLink = new GraphQLWsLink(
  //   createClient({
  //     lazy: true,
  //     retryAttempts: 1,
  //     url: `${process.env.NEXT_PUBLIC_SUBSCRIPTION_HOST}/graphql`,
  //     connectionParams: () =>
  //       rotateToken().then((t) => {
  //         if (!t?.refreshToken) return {};
  //         return { accessToken: t.accessToken };
  //       }),
  //   }),
  // );

  const httpLink = ApolloLink.split(
    (operation) => operation.getContext().upload,
    createUploadLink({
      uri: `${ process.env.NEXT_PUBLIC_HOST }/graphql`,
    }) as unknown as ApolloLink,
    new HttpLink({ uri: `${ process.env.NEXT_PUBLIC_HOST }/graphql` }) as ApolloLink,
  );

  const link = ApolloLink.split(
    ({ query }) => {
      const definition = getMainDefinition(query);
      // return definition.kind==='OperationDefinition' && definition.operation==='subscription';
      return definition.kind === 'OperationDefinition';
    },
    // wsLink,
    httpLink,
  );

  if (typeof window === 'undefined') {
    return ApolloFrom([new SSRMultipartLink({ stripDefer: true }), authLink.concat(link)]);
  }

  return ApolloFrom([errorLink, authLink.concat(link)]);
}

export let apolloClient: ApolloClient<NormalizedCacheObject> | undefined = undefined;

const rsp = relayStylePagination(['filter', 'sort']);

function makeClient() {
  apolloClient = new ApolloClient({
    // cache: new InMemoryCache({
    //   typePolicies: {
    //     Query: {
    //       fields: {
    //         jobLogs: rsp,
    //       },
    //     },
    //     // Subscription: {
    //     //   fields: {
    //     //     jobUpdated: (rawVal: boolean) => rawVal ?? null,
    //     //   },
    //     // },
    //   },
    // }),
    link: generateLinks(),
    cache: new InMemoryCache(),
  });

  return apolloClient;
}

if (process.env.NODE_ENV === 'development' || process.env.NODE_ENV === 'test') {
  // Adds messages only in a dev environment
  loadDevMessages();
  loadErrorMessages();
}

export async function loginWithPassword(username: string, password: string) {
  if (currentScope === 'buyer') {
    ownerFlow = new OwnerFlow(oauthBuyer);
  }
  if (currentScope === 'seller') {
    ownerFlow = new OwnerFlow(oauthSeller);
  }
  if (currentScope === 'admin') {
    ownerFlow = new OwnerFlow(oauthAdmin);
  }

  const tkn = await ownerFlow!.getToken(username, password);
  apolloClient!.resetStore();
  return saveToken(tkn);
}

export async function loginWithAssertion(assertion: string, provider: string) {
  if (currentScope === 'buyer') {
    assertionFlow = new AssertionFLow(oauthBuyer);
  }
  if (currentScope === 'seller') {
    assertionFlow = new AssertionFLow(oauthSeller);
  }
  if (currentScope === 'admin') {
    assertionFlow = new AssertionFLow(oauthAdmin);
  }
  const tkn = await assertionFlow!.getToken(assertion, provider);
  return saveToken(tkn);
}

export function ApolloWrapper({ children }: React.PropsWithChildren) {
  return <ApolloNextAppProvider makeClient={ makeClient }>{ children }</ApolloNextAppProvider>;
}

import { JSOAuth2 } from '@/utils/oauth2/JSOAuth2';

export * from './flow';
// export * from './JSOAuth2';
export * from './OAuth2Token';

export type Scopes = 'buyer' | 'seller' | 'admin';

export const oauthBuyer = new JSOAuth2({
  clientId: process.env.NEXT_PUBLIC_BUYER_CLIENT_ID,
  clientSecret: process.env.NEXT_PUBLIC_BUYER_CLIENT_SECRET,
  accessTokenUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/token`,
  authorizationUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/authorize`,
  scopes: ['buyer'],
});

export const oauthSeller = new JSOAuth2({
  clientId: process.env.NEXT_PUBLIC_SELLER_CLIENT_ID,
  clientSecret: process.env.NEXT_PUBLIC_SELLER_CLIENT_SECRET,
  accessTokenUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/token`,
  authorizationUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/authorize`,
  scopes: ['seller'],
});

export const oauthAdmin = new JSOAuth2({
  clientId: process.env.NEXT_PUBLIC_ADMIN_CLIENT_ID,
  clientSecret: process.env.NEXT_PUBLIC_ADMIN_CLIENT_SECRET,
  accessTokenUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/token`,
  authorizationUri: `${ process.env.NEXT_PUBLIC_HOST }/oauth/authorize`,
  scopes: ['admin'],
});

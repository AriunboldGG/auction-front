import { MeQuery } from '@/gql/query/me.generated';

export function IsAdmin(user: NonNullable<MeQuery['me']>): boolean {
  return user?.levelId!==null && user?.levelId===1;
}


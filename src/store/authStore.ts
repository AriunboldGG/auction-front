import { create } from 'zustand';
import cookies from 'js-cookie';
import { userTokenField } from '@/config/constants';
import { useApolloClient } from '@apollo/client';
import { usePathname, useRouter } from 'next/navigation';
import { notification } from 'antd'


type AuthStore = {
  isAuth: boolean;
  login: () => Promise<void>;
  logout: (redirectRoute: string) => Promise<void>;
  toLogin: (redirectRoute: string) => void;
  setAuth: (auth: boolean) => void;
};

export const useAuthStore = () => {
  const client = useApolloClient();
  const router = useRouter();
  const pathname = usePathname();

  return create<AuthStore>((set) => ({
    isAuth: typeof window === 'undefined' ? true : !!cookies.get(userTokenField),
    setAuth: (auth) => set({ isAuth: auth }),
    login: async () => {
      await client.resetStore();
      set({ isAuth: true });
    },
    logout: async (redirectRoute) => {
      cookies.remove(userTokenField);
      cookies.remove('cs.t');
      set({ isAuth: false });
      await client.resetStore();
      notification.open({ type: 'info', message: 'Системээс гарлаа', duration: 1 });
      router.push(redirectRoute);
      cookies.set('redirect', `/${ pathname }`);
    },
    toLogin: (redirectRoute) => {
      router.push(redirectRoute);
      cookies.set('redirect', `/${ pathname }`);
    },
  }))();
};

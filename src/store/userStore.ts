import { create } from 'zustand';
import { MeQuery, useMeQuery } from '@/gql/query/me.generated';
import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'

type UserStore = {
  user: MeQuery['me'] | undefined;
  loading: boolean;
  refetch: () => void;
  setUser: (user: MeQuery['me'] | undefined) => void;
  setLoading: (loading: boolean) => void;
};

export const useUserStore = create<UserStore>((set) => ({
  user: undefined,
  loading: false,
  refetch: () => {
  },
  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
}));

// Custom hook to sync Zustand store with useMeQuery
export const useUserStoreSync = () => {
  const { isAuth } = useAuthStore();
  const { data, refetch, loading } = useMeQuery({ skip: !isAuth, fetchPolicy: 'network-only' });
  const setUser = useUserStore((state) => state.setUser);
  const setLoading = useUserStore((state) => state.setLoading);

  useEffect(() => {
    setLoading(loading);
    setUser(data?.me);
  }, [data, loading, setUser, setLoading]);

  // Update refetch in store
  useEffect(() => {
    useUserStore.setState({ refetch });
  }, [refetch]);
};

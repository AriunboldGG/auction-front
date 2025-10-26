import { useEffect, useRef } from 'react';

type Callback = () => void;

export function useInterval(callback: Callback, delay: number | null, start: boolean): void {
  const savedCallback = useRef<Callback>();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    function tick() {
      savedCallback.current!();
    }

    if (delay !== null && start) {
      let id = setInterval(tick, delay);
      return () => clearInterval(id);
    }
  }, [delay, start]);
}

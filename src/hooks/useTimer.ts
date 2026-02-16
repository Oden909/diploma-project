import { useEffect, useRef } from 'react';
import { useTimerStore } from '../store/timerStore';
export function useTimerTick() {
  const running = useTimerStore(s => s.running);
  const tick = useTimerStore(s => s.tick);
  const ref = useRef<number | null>(null);
  useEffect(() => {
    if (running) { ref.current = window.setInterval(tick, 1000); }
    else if (ref.current) { clearInterval(ref.current); ref.current = null; }
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [running, tick]);
}

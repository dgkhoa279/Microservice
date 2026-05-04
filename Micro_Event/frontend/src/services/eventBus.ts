type EventHandler<T = any> = (payload: T) => void;

const listeners: Record<string, Set<EventHandler>> = {};

export const eventBus = {
  subscribe(event: string, handler: EventHandler) {
    if (!listeners[event]) listeners[event] = new Set();
    listeners[event].add(handler);
    return () => listeners[event]?.delete(handler);
  },

  publish(event: string, payload?: any) {
    try {
      // lightweight log for debugging
      // eslint-disable-next-line no-console
      console.log('[eventBus] publish', event, payload);
      const set = listeners[event];
      if (!set) return;
      set.forEach((h) => {
        try {
          h(payload);
        } catch (err) {
          // eslint-disable-next-line no-console
          console.error('[eventBus] handler error for', event, err);
        }
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[eventBus] publish error', err);
    }
  },
};

export default eventBus;

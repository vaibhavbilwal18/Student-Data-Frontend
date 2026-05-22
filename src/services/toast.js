const listeners = new Set();
let nextId = 1;

const emit = (type, message, title) => {
  const payload = { id: nextId++, type, message, title };
  listeners.forEach((fn) => fn(payload));
};

export const toast = {
  success: (message, title = 'Success')  => emit('success', message, title),
  error:   (message, title = 'Error')    => emit('error',   message, title),
  warning: (message, title = 'Warning')  => emit('warning', message, title),
  info:    (message, title = 'Info')     => emit('info',    message, title),
  subscribe: (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

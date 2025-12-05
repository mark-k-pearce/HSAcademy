// File: src/lib/globalErrorCapture.js

export function initGlobalErrorCapture() {

  // Capture regular errors
  window.addEventListener('error', (event) => {
    const err = {
      type: 'error',
      message: event.message,
      stack: event.error?.stack || null,
      source: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      time: new Date().toISOString()
    };

    localStorage.setItem('last_runtime_error', JSON.stringify(err));
  });

  // Capture unhandled promise rejections
  window.addEventListener('unhandledrejection', (event) => {
    const err = {
      type: 'unhandledrejection',
      message: event.reason?.message || String(event.reason),
      stack: event.reason?.stack || null,
      time: new Date().toISOString()
    };

    localStorage.setItem('last_runtime_error', JSON.stringify(err));
  });
}

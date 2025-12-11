import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// This configures a Service Worker with the given request handlers.
export const worker = setupWorker(...handlers);

// Auto-start the worker in development (Vite) so `import './mocks/browser'` enables mocks.
if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
	worker.start().catch((err) => {
		// eslint-disable-next-line no-console
		console.warn('MSW failed to start:', err);
	});
}

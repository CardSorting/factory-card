export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('[Instrumentation] PlayMoreTCG Card Creator Headless API initialized');
  }
}

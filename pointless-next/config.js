/* Pointless: which adapters to use. This is the only file to change per environment.
 *
 * Public test site (today): Supabase Realtime + browser-only storage.
 * Company (planned), for example:
 *   realtime: { provider: 'webpubsub', negotiateUrl: '/api/negotiate' },
 *   storage:  { provider: 'api', baseUrl: '/api' },
 * Quick local test in two tabs of the same browser, no network: add ?rt=local to the URL.
 */
window.POINTLESS_CONFIG = {
  realtime: {
    provider: 'supabase',
    url: 'https://rjrgiqntoxhmjluoioev.supabase.co',
    key: 'sb_publishable_rx0WCjg-bJnwcjpgyve0yg_JcxQKcba', // publishable key, public by design
    lib: 'supabase.js',
  },
  storage: { provider: 'browser' },
  // Hostnames where the app opens the live room instead of the bot demo.
  liveHosts: ['yunghlabs.com.br', 'www.yunghlabs.com.br', '.github.io'],
};

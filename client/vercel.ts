const target = process.env.API_PROXY_TARGET;
if (!target || !/^https:\/\/[^/?#@\s\\]+\/?$/i.test(target)) {
  throw new Error('Set API_PROXY_TARGET to the HTTPS backend origin without /api.');
}
const { origin } = new URL(target);

export const config = {
  framework: 'vite',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  rewrites: [
    { source: '/api', destination: origin + '/api' },
    { source: '/api/:path*', destination: origin + '/api/:path*' },
    { source: '/((?!api(?:/|$)).*)', destination: '/index.html' },
  ],
};

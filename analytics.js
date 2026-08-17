// Vercel Web Analytics initialization
// This file loads and initializes Vercel Analytics for the static site

import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
// The inject function automatically detects the environment and starts tracking page views
inject({
  mode: 'auto', // Uses 'production' when deployed to Vercel, 'development' otherwise
  debug: false   // Set to true to enable debug logging in development
});

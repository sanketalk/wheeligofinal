import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Wheeligo - Premium Self-Drive Car Rentals',
    short_name: 'Wheeligo',
    description: 'Experience luxury on your terms with Wheeligo premium self-drive car rentals.',
    start_url: '/',
    display: 'standalone',
    background_color: '#020617',
    theme_color: '#3B82F6',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}

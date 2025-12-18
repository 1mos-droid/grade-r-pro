import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching'

// Clean up old cache data
cleanupOutdatedCaches()

// Save the files listed in the manifest (Vite handles this list automatically)
precacheAndRoute(self.__WB_MANIFEST)

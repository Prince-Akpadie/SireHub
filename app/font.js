// app/font.js
import localFont from 'next/font/local'

export const spaceGrotesk = localFont({
  src: [
    {
      path: '../assets/fonts/sora-regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const inter = localFont({
  src: [
    {
      path: '../assets/fonts/eudoxus-sans-regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../assets/fonts/eudoxus-sans-bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
})
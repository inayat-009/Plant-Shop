import './globals.css'

export const metadata = {
  title: 'PlantShop – Premium Indoor & Outdoor Plants',
  description: 'Discover beautiful indoor and outdoor plants. Fresh, healthy, and delivered to your door.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

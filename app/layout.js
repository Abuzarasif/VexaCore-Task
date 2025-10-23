import './globals.css'

export const metadata = {
  title: 'Theme Switcher App',
  description: 'A simple web app with light and dark mode',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}


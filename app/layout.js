import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Test App (Git URL Dependency)',
  description: 'Test application for scanner Git URL dependency coverage',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

import './globals.css';

export const metadata = {
  title: 'TDC Matchmaker',
  description: 'Internal Tool for TDC Matchmakers',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

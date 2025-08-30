import './globals.css';

export const metadata = {
  title: 'Student Emergency Dashboard',
  description: 'A dashboard for student emergency information',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

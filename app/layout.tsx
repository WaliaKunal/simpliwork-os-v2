import NavBar from '@/components/nav-bar';
import '../styles/globals.css';

export const metadata = {
  title: 'Simpliwork OS',
  description: 'Manage enterprise office leasing deals.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        <main>{children}</main>
      </body>
    </html>
  );
}

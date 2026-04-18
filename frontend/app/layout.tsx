import { UserProvider } from '@/lib/useUser';
import './globals.css'; // Assume globals.css exists or shadcn setup

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}


import './globals.css';
import Toolbar from '../components/Toolbar';

export const metadata = {
  title: 'Ravi Kumar - Resume',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Toolbar />
        <main className="py-8">{children}</main>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: '我的个人博客',
  description: '分享技术、生活和思考',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="container">
          <header className="header">
            <nav className="nav">
              <Link href="/" className="logo">
                我的博客
              </Link>
              <div className="nav-links">
                <Link href="/">首页</Link>
                <Link href="/blog">博客</Link>
              </div>
            </nav>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">
            <p>&copy; 2025 我的个人博客. Built with Next.js</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

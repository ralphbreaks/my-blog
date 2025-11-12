import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function Home() {
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 3); // 显示最新的3篇文章

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero-title">欢迎来到我的博客</h1>
        <p className="hero-subtitle">
          分享技术经验、学习笔记和生活感悟
        </p>
      </section>

      <section className="recent-posts">
        <h2>最新文章</h2>
        <div className="posts-grid">
          {recentPosts.map((post) => (
            <article key={post.slug} className="post-card">
              <Link href={`/blog/${post.slug}`}>
                <h3>{post.title}</h3>
                <p className="post-date">{post.date}</p>
                <p className="post-excerpt">{post.excerpt}</p>
                <span className="read-more">阅读全文 →</span>
              </Link>
            </article>
          ))}
        </div>
        <div className="view-all">
          <Link href="/blog">查看所有文章 →</Link>
        </div>
      </section>
    </div>
  );
}

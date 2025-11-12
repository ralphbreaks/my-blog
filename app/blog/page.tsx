import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="blog-page">
      <h1>所有文章</h1>
      <div className="posts-list">
        {posts.map((post) => (
          <article key={post.slug} className="post-item">
            <Link href={`/blog/${post.slug}`}>
              <h2>{post.title}</h2>
              <p className="post-date">{post.date}</p>
              <p className="post-excerpt">{post.excerpt}</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

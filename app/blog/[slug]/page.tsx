import { getPostBySlug, getAllPosts } from '@/lib/posts';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);

  return (
    <article className="post">
      <div className="post-header">
        <Link href="/blog" className="back-link">
          ← 返回博客列表
        </Link>
        <h1>{post.title}</h1>
        <p className="post-date">{post.date}</p>
      </div>
      <div
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
    </article>
  );
}

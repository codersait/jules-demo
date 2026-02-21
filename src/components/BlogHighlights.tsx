import React from 'react';

interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
}

const blogPosts: BlogPost[] = [
  {
    title: '5 Reasons Why React Native is Perfect for Startups',
    excerpt: 'Discover why React Native is the go-to choice for building cross-platform mobile apps.',
    date: 'Oct 24, 2023',
  },
  {
    title: 'Integrating AI into Your Frontend Workflow',
    excerpt: 'Learn how to leverage AI tools to boost your frontend development productivity.',
    date: 'Nov 12, 2023',
  },
  {
    title: 'The Future of Web Development with Vite',
    excerpt: 'Explore the benefits of using Vite for faster builds and better developer experience.',
    date: 'Dec 05, 2023',
  },
];

const BlogHighlights: React.FC = () => {
  return (
    <section className="blog-highlights">
      <h2>Latest from the Blog</h2>
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <article key={post.title} className="blog-card">
            <h3>{post.title}</h3>
            <p className="blog-date">{post.date}</p>
            <p className="blog-excerpt">{post.excerpt}</p>
            <a href="#" className="read-more">Read More &rarr;</a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogHighlights;

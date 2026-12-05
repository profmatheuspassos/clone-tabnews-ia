import { timeAgo } from "../../lib/posts";

export default function PostList({ posts }) {
  return (
    <ol className="post-list">
      {posts.map((post) => (
        <li key={post.slug} className="post-item">
          <a className="post-title" href={`/${post.author}/${post.slug}`}>
            {post.title}
          </a>
          <div className="post-meta">
            <span>{post.tabcoins} tabcoins</span>
            <span>·</span>
            <span>
              {post.comments} {post.comments === 1 ? "comentário" : "comentários"}
            </span>
            <span>·</span>
            <a href={`/${post.author}`} className="post-author">
              {post.author}
            </a>
            <span>·</span>
            <span>{timeAgo(post.hoursAgo)}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

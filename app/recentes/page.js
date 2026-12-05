import Header from "../components/Header";
import PostList from "../components/PostList";
import { getPosts } from "../../lib/posts";

export const metadata = { title: "Recentes · TabNews" };

export default function Recentes() {
  return (
    <>
      <Header active="new" />
      <main className="container">
        <PostList posts={getPosts("new")} />
      </main>
    </>
  );
}

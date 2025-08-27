import Article from "./Article";

const posts = [
  {
    id: 1,
    title: "The WET Codebase",
    date: "July 13, 2020",
    readTime: "☕️ 1 min read",
    preview: "Come waste your time with me."
  },
  {
    id: 2,
    title: "Goodbye, Clean Code",
    date: "January 11, 2020",
    readTime: "☕️ 5 min read",
    preview: "Let clean code guide you. Then let it go."
  },
  {
    id: 3,
    title: "My Decade in Review",
    date: "January 1, 2020",
    readTime: "☕️☕️☕️☕️☕️ 26 min read",
    preview: "A personal reflection."
  }
];

function ArticleList() {
  return (
    <main>
      {posts.map(post => (
        <Article
          key={post.id}
          title={post.title}
          date={post.date}
          preview={post.preview}
          readTime={post.readTime}
        />
      ))}
    </main>
  );
}

export default ArticleList;

function Article({ title, date = "January 1, 1970", preview, readTime }) {
  return (
    <article style={{ marginBottom: "2rem" }}>
      <h2 style={{
        fontSize: "2rem",
        fontWeight: "800",
        color: "#ff79c6"
      }}>
        {title}
      </h2>
      <small style={{ color: "#ccc" }}>
        {date} • {readTime}
      </small>
      <p style={{ color: "white", fontSize: "1.1rem" }}>{preview}</p>
    </article>
  );
}

export default Article;

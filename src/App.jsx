import Header from "./components/Header";
import About from "./components/About";
import ArticleList from "./components/ArticleList";

function App() {
  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#282c35",
      padding: "2rem 4rem",
      minHeight: "100vh"
    }}>
      <Header />
      <About />
      <ArticleList />
    </div>
  );
}

export default App;

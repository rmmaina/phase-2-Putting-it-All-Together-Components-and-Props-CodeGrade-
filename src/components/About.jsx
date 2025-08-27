function About() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
      <img
        src="https://overreacted.io/static/profile-pic-c715447ce38098828758e525a1128b87.jpg"
        alt="blog logo"
        style={{ width: "80px", borderRadius: "50%" }}
      />
      <div style={{ color: "#ccd6f6" }}>
        <p>
          Personal blog by <a href="#" style={{ color: "#f773ab" }}>Dan Abramov</a>.<br />
          I explain with words and code.
        </p>
      </div>
    </div>
  );
}

export default About;


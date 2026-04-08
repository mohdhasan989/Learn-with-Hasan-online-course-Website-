function Home() {
  return (
    <div className="container-fluid mt-5 px-4">

      {/* 🔥 Hero Section */}
      <div className="row align-items-center">

        {/* Left → Text */}
        <div className="col-md-6">
          <h1 className="fw-bold display-5">Study With Us 🚀</h1>

          <p className="mt-3">
            Learn programming, AI, and modern technologies with our interactive
            courses. Build real-world projects and boost your career.
          </p>

          <button className="btn btn-primary mt-3">
            Get Started ➜
          </button>
        </div>

        {/* Right → Image */}
        <div className="col-md-6">
          <img
            src="/images/img2.jpg"
            alt="Student"
            className="img-fluid rounded shadow"
            style={{ height: "300px", objectFit: "cover", width: "100%" }}
          />
        </div>

      </div>

      {/* 🔥 Course Section (CORRECT POSITION) */}
      <div className="mt-5">
        <h3 className="mb-3">Popular Courses 📚</h3>

        <div
          style={{
            display: "flex",
            overflowX: "auto",
            overflowY: "hidden",   // ✅ prevent vertical scroll
            gap: "20px",
            paddingBottom: "10px"
          }}
        >

          {/* React */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/react.png"
              className="card-img-top"
              alt="React"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>React Course</h5>
              <p>Learn React from basics</p>
            </div>
          </div>

          {/* Python */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/python.png"
              className="card-img-top"
              alt="Python"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>Python Course</h5>
              <p>Master Python programming</p>
            </div>
          </div>

          {/* AI */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/AIimg.jpg"
              className="card-img-top"
              alt="AI"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>AI Course</h5>
              <p>Introduction to AI & ML</p>
            </div>
          </div>

          {/* ✅ Java (NEW) */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/java.jpg"
              className="card-img-top"
              alt="Java"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>Java Course</h5>
              <p>Learn Java programming</p>
            </div>
          </div>
          {/* ✅ C++ (NEW) */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/C++.png"
              className="card-img-top"
              alt="Java"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>C++ Course</h5>
              <p>Learn C++ programming</p>
            </div>
          </div>
          {/* ✅ C++ (NEW) */}
          <div className="card" style={{ minWidth: "250px" }}>
            <img
              src="/images/HG.png"
              className="card-img-top"
              alt="Java"
              style={{ height: "150px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5>Hugging Face Course</h5>
              <p>Learn Hugging Face </p>
            </div>
          </div>

        </div>
      </div>
      <footer style={{ color: "black" }} className="mt-5">

  <div className="container py-5">
    <div className="row">

      {/* Column 1 */}
      <div className="col-md-3">
        <h6>About</h6>
        <ul className="list-unstyled mt-3">
          <li>About us</li>
          <li>Careers</li>
          <li>Contact us</li>
          <li>Blog</li>
          <li>Investors</li>
        </ul>
      </div>

      {/* Column 2 */}
      <div className="col-md-3">
        <h6>Discover LearnAI</h6>
        <ul className="list-unstyled mt-3">
          <li>Get the app</li>
          <li>Teach on platform</li>
          <li>Plans and Pricing</li>
          <li>Affiliate</li>
          <li>Help and Support</li>
        </ul>
      </div>

      {/* Column 3 */}
      <div className="col-md-3">
        <h6>LearnAI for Business</h6>
        <ul className="list-unstyled mt-3">
          <li>Business Solutions</li>
        </ul>
      </div>

      {/* Column 4 */}
      <div className="col-md-3">
        <h6>Legal & Accessibility</h6>
        <ul className="list-unstyled mt-3">
          <li>Accessibility</li>
          <li>Privacy policy</li>
          <li>Sitemap</li>
          <li>Terms</li>
        </ul>
      </div>

    </div>
  </div>

  {/* Bottom Bar */}
  <div
    className="d-flex justify-content-between align-items-center px-4 py-3"
    style={{ borderTop: "1px solid #444" }}
  >
    <div>
      <h5 style={{ margin: 0 }}>LearnAI</h5>
      <small>© 2026 LearnAI, Inc.</small>
    </div>

    <div>
      <span>Cookie settings</span>
    </div>

    <div>
      🌐 English
    </div>
  </div>

</footer>

    </div>
    
  );
  
}

export default Home;
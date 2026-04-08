import { useState } from "react";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [video, setVideo] = useState("/videos/sample.mp4");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isOpen, setIsOpen] = useState(true);

  // ✅ Course Data
  const courses = {
    react: {
      title: "React Course 🎥",
      videos: [
        { name: "Lesson 1", src: "/videos/sample.mp4" },
        { name: "Lesson 2", src: "/videos/video2.mp4" },
        { name: "Lesson 3", src: "/videos/video3.mp4" }
      ]
    },
    python: {
      title: "Python Course 🐍",
      videos: [
        { name: "Intro", src: "/videos/python1.mp4" },
        { name: "Basics", src: "/videos/python2.mp4" }
      ]
    }
  };

  return (
    <div className="container-fluid">
      <div className="row">

        {/* ☰ Toggle Button */}
        <div className="p-2">
          <button
            className="btn btn-dark"
            title="Toggle Sidebar"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Sidebar */}
        {isOpen && (
          <div className="col-md-3 bg-light vh-100 p-3 shadow">
            <h4 className="mb-4">Dashboard</h4>

            <button
              className="btn btn-warning w-100 mb-2"
              title="Change your password"
              onClick={() => setActiveTab("change")}
            >
              Change Password
            </button>

            <button
              className="btn btn-danger w-100 mb-2"
              title="Logout from account"
            >
              Logout
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className={isOpen ? "col-md-9 p-4" : "col-md-12 p-4"}>
          <h2>Welcome to Dashboard 👋</h2>

          <div className="mt-4">

            {/* 📚 Course List */}
            {activeTab === "dashboard" && !selectedCourse && (
              <div>
                <h4 className="mb-3">Available Courses</h4>

                <div className="row">
                  {Object.keys(courses).map((key, index) => (
                    <div className="col-md-4 mb-3" key={index}>
                      <div
                        className="card p-3 shadow"
                        style={{ cursor: "pointer" }}
                        title={`Open ${courses[key].title}`}
                        onClick={() => {
                          setSelectedCourse(key);
                          setVideo(courses[key].videos[0].src);
                          setActiveTab("course");
                        }}
                      >
                        <h5>{courses[key].title}</h5>
                        <p>{courses[key].videos.length} Lessons</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 🎥 Course Player */}
            {activeTab === "course" && selectedCourse && (
              <div className="card p-4 shadow">
                <h4>{courses[selectedCourse].title}</h4>

                <div className="row mt-3">

                  {/* Video */}
                  <div className="col-md-8">
                    <video key={video} width="100%" height="300" controls>
                      <source src={video} type="video/mp4" />
                    </video>
                  </div>

                  {/* Lessons */}
                  <div className="col-md-4">
                    <h6>Lessons</h6>

                    <ul className="list-group">
                      {courses[selectedCourse].videos.map((vid, index) => (
                        <li
                          key={index}
                          className={`list-group-item ${
                            video === vid.src ? "active" : ""
                          }`}
                          style={{ cursor: "pointer" }}
                          title={`Play ${vid.name}`}
                          onClick={() => setVideo(vid.src)}
                        >
                          {vid.name}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Back Button */}
                <button
                  className="btn btn-secondary mt-3"
                  onClick={() => {
                    setSelectedCourse(null);
                    setActiveTab("dashboard");
                  }}
                >
                  ← Back to Courses
                </button>
              </div>
            )}

            {/* 🔐 Change Password */}
            {activeTab === "change" && (
              <div className="card p-4 shadow" style={{ maxWidth: "400px" }}>
                <h4>Change Password</h4>

                <input
                  type="password"
                  className="form-control mt-2"
                  placeholder="Current Password"
                />

                <input
                  type="password"
                  className="form-control mt-2"
                  placeholder="New Password"
                />

                <input
                  type="password"
                  className="form-control mt-2"
                  placeholder="Confirm Password"
                />

                <button className="btn btn-success mt-3 w-100">
                  Update Password
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
function Course() {
  return (
    <div className="container mt-5">
      <h2>Course: React Basics</h2>

      <div className="mt-4">
        <video width="100%" controls>
          <source src="/videos/sample.mp4" type="video/mp4" />
          Your browser does not support video.
        </video>
      </div>
    </div>
  );
}

export default Course;
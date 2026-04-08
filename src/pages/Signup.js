function Signup() {
  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Sign Up</h3>

        <div className="mb-3">
          <input type="text" className="form-control" placeholder="Full Name" />
        </div>

        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Email" />
        </div>

        <div className="mb-3">
          <input type="password" className="form-control" placeholder="Password" />
        </div>

        <button className="btn btn-success w-100">Sign Up</button>
      </div>
    </div>
  );
}

export default Signup;
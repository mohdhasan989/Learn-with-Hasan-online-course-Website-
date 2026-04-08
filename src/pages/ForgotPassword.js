function ForgotPassword() {
  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-4">Reset Password</h3>

        <div className="mb-3">
          <input type="email" className="form-control" placeholder="Enter your email" />
        </div>

        <button className="btn btn-warning w-100">Send Reset Link</button>
      </div>
    </div>
  );
}

export default ForgotPassword;
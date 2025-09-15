import { useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

function Login(props) {
  console.log(props);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    emailErr: "",
    passwordErr: "",
  });

  const history = useHistory();

  const handleForm = (e) => {
    if (e.target.name === "email") {
      setEmail(e.target.value);
      e.target.value.length === 0
        ? setErrors({ ...errors, emailErr: "Email is required" })
        : !/\S+@\S+\.\S+/.test(e.target.value)
        ? setErrors({ ...errors, emailErr: "Invalid email format" })
        : setErrors({ ...errors, emailErr: "" });
    } else {
      setPassword(e.target.value);
      e.target.value.length === 0
        ? setErrors({ ...errors, passwordErr: "Password is required" })
        : e.target.value.length < 8
        ? setErrors({
            ...errors,
            passwordErr: "Password must be at least 8 characters",
          })
        : setErrors({ ...errors, passwordErr: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    history.push("/movie");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div
        className="card shadow p-4"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        <h2 className="mb-4 text-center" style={{ color: "tomato" }}>
          Login
        </h2>

        <form onSubmit={(e) => handleSubmit(e)}>
          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="text"
              className={`form-control ${errors.emailErr && "border-danger"}`}
              value={email}
              onChange={(e) => handleForm(e)}
              name="email"
              placeholder="Enter your email"
            />
            <p className="text-danger small mb-0">{errors.emailErr}</p>
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <input
              type="password"
              className={`form-control ${errors.passwordErr && "border-danger"}`}
              value={password}
              onChange={(e) => handleForm(e)}
              name="password"
              placeholder="Enter your password"
            />
            <p className="text-danger small mb-0">{errors.passwordErr}</p>
          </div>

          {/* Submit button */}
          <button
            disabled={!email || !password || errors.emailErr || errors.passwordErr}
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: "tomato", color: "white" }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;

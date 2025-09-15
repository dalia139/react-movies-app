import { useState } from "react";
import { useLocation, useHistory, useRouteMatch } from "react-router-dom";

function Register() {
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setusername] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");

  const [errors, setErrors] = useState({
    nameErr: "",
    emailErr: "",
    usernameErr: "",
    passwordErr: "",
    confirmpasswordErr: "",
  });

  const history = useHistory();
  const location = useLocation();
  const match = useRouteMatch();

  const handleForm = (e) => {
    if (e.target.name === "name") {
      setname(e.target.value);
      e.target.value.length === 0
        ? setErrors({ ...errors, nameErr: "name is required" })
        : e.target.value.length < 3
        ? setErrors({ ...errors, nameErr: "name is invalid  " })
        : setErrors({ ...errors, nameErr: "" });
    }

    if (e.target.name === "username") {
      setusername(e.target.value);
      e.target.value.length === 0
        ? setErrors({ ...errors, usernameErr: "Username is required" })
        : /\s/.test(e.target.value)
        ? setErrors({
            ...errors,
            usernameErr: "Username must not contain spaces",
          })
        : e.target.value.length < 3
        ? setErrors({
            ...errors,
            usernameErr: "Username must be at least 3 characters",
          })
        : setErrors({ ...errors, usernameErr: "" });
    }

    if (e.target.name === "email") {
      setEmail(e.target.value);
      e.target.value.length === 0
        ? setErrors({ ...errors, emailErr: "Email is required" })
        : !/\S+@\S+\.\S+/.test(e.target.value)
        ? setErrors({ ...errors, emailErr: "Invalid email format" })
        : setErrors({ ...errors, emailErr: "" });
    }

    if (e.target.name === "password") {
      setPassword(e.target.value);
      const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@%$#]).{8,}$/;
      e.target.value.length === 0
        ? setErrors({ ...errors, passwordErr: "Password is required" })
        : !passwordRegex.test(e.target.value)
        ? setErrors({
            ...errors,
            passwordErr:
              "Password must be ≥8 chars, contain uppercase, lowercase, number & special (@%$#)",
          })
        : setErrors({ ...errors, passwordErr: "" });
    }

    if (e.target.name === "confirmpassword") {
      setconfirmpassword(e.target.value);
      e.target.value.length === 0
        ? setErrors({
            ...errors,
            confirmpasswordErr: "Confirm password is required",
          })
        : e.target.value !== password
        ? setErrors({
            ...errors,
            confirmpasswordErr: "Passwords do not match",
          })
        : setErrors({ ...errors, confirmpasswordErr: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    history.push("/Login");
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div
        className="card shadow p-4 bg-white"
        style={{ width: "400px", borderRadius: "15px" }}
      >
        {/* Title */}
        <h2 className="mb-4 text-center fw-bold" style={{ color: "tomato" }}>
          Register
        </h2>

        <form onSubmit={(e) => handleSubmit(e)}>
          {/* name */}
          <div className="mb-3">
            <label className="form-label fw-bold">Name</label>
            <input
              type="text"
              className={`form-control ${errors.nameErr && "border-danger"}`}
              value={name}
              onChange={(e) => handleForm(e)}
              name="name"
              placeholder="Enter your name"
            />
            <p className="text-danger small mb-0">{errors.nameErr}</p>
          </div>

          {/* email */}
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

          {/* username */}
          <div className="mb-3">
            <label className="form-label fw-bold">User Name</label>
            <input
              type="text"
              className={`form-control ${
                errors.usernameErr && "border-danger"
              }`}
              value={username}
              onChange={(e) => handleForm(e)}
              name="username"
              placeholder="Enter your username"
            />
            <p className="text-danger small mb-0">{errors.usernameErr}</p>
          </div>

          {/* password */}
          <div className="mb-3">
            <label className="form-label fw-bold">Password</label>
            <input
              type="password"
              className={`form-control ${
                errors.passwordErr && "border-danger"
              }`}
              value={password}
              onChange={(e) => handleForm(e)}
              name="password"
              placeholder="Enter your password"
            />
            <p className="text-danger small mb-0">{errors.passwordErr}</p>
          </div>

          {/* confirm password */}
          <div className="mb-3">
            <label className="form-label fw-bold">Confirm Password</label>
            <input
              type="password"
              className={`form-control ${
                errors.confirmpasswordErr && "border-danger"
              }`}
              value={confirmpassword}
              onChange={(e) => handleForm(e)}
              name="confirmpassword"
              placeholder="Re-enter your password"
            />
            <p className="text-danger small mb-0">
              {errors.confirmpasswordErr}
            </p>
          </div>

          {/* submit */}
          <button
            disabled={
              !name ||
              !username ||
              !email ||
              !password ||
              !confirmpassword ||
              errors.nameErr ||
              errors.emailErr ||
              errors.usernameErr ||
              errors.passwordErr ||
              errors.confirmpasswordErr
            }
            type="submit"
            className="btn w-100"
            style={{ backgroundColor: "tomato", color: "#fff" }}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
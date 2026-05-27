import { Button } from "../components/button";
import { InputField } from "../components/inputField";
import "../styles/login.css";

const Login = () => {
  return (
    <div className="login-page">
      <div className="login-content">
        <h1>
          Signin to your <br />
          PopX account
        </h1>
        <p>
          Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
        </p>
        <br />
        <InputField
          id="email"
          label="Email Adderess  "
          type="text"
          placeholder="Enter your email"
          className="inpAndBtn"
        />
        <br />
        <InputField
          id="password"
          label="Password"
          type="text"
          placeholder="Enter your password"
          className="inpAndBtn"
        />
        <br />
        <Button text="Login" className="login-btn inpAndBtn" />
      </div>
    </div>
  );
};

export default Login;

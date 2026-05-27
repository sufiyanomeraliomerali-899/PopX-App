import { Button } from "../components/button";
import { InputField } from "../components/inputField";
import { useNavigate } from "react-router-dom";
import "../styles/register.css";

const Register = () => {
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate("/account");
  };

  return (
    <div className="register-page">
      <div className="register-content">
        <h1>
          Create your
          <br />
          PopX account
        </h1>
        <br />
        <InputField
          id="fullName"
          label="Full Name"
          type="text"
          placeholder="Full name"
          className="inpAndBtn"
        />
        <br />
        <InputField
          id="phoneNum"
          label="Phone number"
          type="number"
          placeholder="Phone number"
          className="inpAndBtn"
        />
        <br />
        <InputField
          id="email"
          label="Email Address"
          type="text"
          placeholder="Email"
          className="inpAndBtn"
        />
        <br />
        <InputField
          id="password"
          label="Password"
          type="text"
          placeholder="Password"
          className="inpAndBtn"
        />
        <br />
        <InputField
          id="companyName"
          label="Company name"
          type="text"
          placeholder="Company name"
          className="inpAndBtn"
        />
        <br />
        <div className="radio-group">
          <p>
            Are you an Agency?<span>*</span>
          </p>
          <div className="radio-options">
            <label>
              <input type="radio" name="agency" /> Yes
            </label>
            &nbsp; &nbsp;
            <label>
              <input type="radio" name="agency" /> No
            </label>
          </div>
          <br />
        </div>
        <Button
          text="Create Account"
          className="register-btn inpAndBtn"
          onClick={handleCreateAccount}
        />
      </div>
    </div>
  );
};

export default Register;

import { useNavigate } from "react-router-dom";
import { Button } from "../components/button";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <div className="welcomeAndBtns">
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit,
        </p>
        <br />
        <Button
          text="Create Account"
          onClick={() => navigate("/register")}
          className="register-btn"
        />
        <br />
        <Button
          text="Already Registered? Login"
          onClick={() => navigate("login")}
          className="login-btn"
        />
      </div>
    </div>
  );
}

export default Home;

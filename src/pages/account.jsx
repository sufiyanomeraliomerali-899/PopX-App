import "../styles/account.css";

function Account() {
  return (
    <div className="account-page">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>
      <div className="profile-section">
        <div className="profile-top">
          <div className="image-container">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.gzp3Wbpv3n9_8Ilr4i0TRwHaHa?pid=Api&P=0&h=180"
              alt="profile"
              className="profile-image"
            />
          </div>

          <div className="profile-info">
            <h3>Sufiyan_oa</h3>
            <p>sufiyanomerali00@gmail.com</p>
          </div>
        </div>

        <div className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </div>
      </div>

      <div className="dotted-line"></div>
    </div>
  );
}

export default Account;

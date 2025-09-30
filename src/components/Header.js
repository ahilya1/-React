
import {LOGO_URL} from "../utility/mockData"
const Header = () => {
  return (
    <div className="header">
      <div className="logo">
        <img
          className="image-logo"
          src={LOGO_URL}
        ></img>
      </div>
      <div className="nav-items">
        <ul>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
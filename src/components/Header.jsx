import "./Header.css";

function Header() {
  return (
    <header>
      <h1>React Practice</h1>

      <div className="nav-bar">
        <p>Matin Jafari</p>

        <ul>
          <li>Headers</li>
          <li>Components</li>
          <li>Props</li>
          <li>State</li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
import "./Header.css";

function Header(props) {
  return (
    <header className="header">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="logo"
      />

      <h1>{props.title}</h1>
    </header>
  );
}

export default Header;
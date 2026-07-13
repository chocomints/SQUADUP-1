function Navbar({ page, onChangePage }) {
  return (
    <div className="navbar">
      <button
        className={page === "swipe" ? "nav-active" : ""}
        onClick={() => onChangePage("swipe")}
      >
        ❤️
        <span>Swipe</span>
      </button>

      <button
        className={page === "chat" ? "nav-active" : ""}
        onClick={() => onChangePage("chat")}
      >
        💬
        <span>Chat</span>
      </button>

      <button
        className={page === "profile" ? "nav-active" : ""}
        onClick={() => onChangePage("profile")}
      >
        👤
        <span>Profile</span>
      </button>
    </div>
  );
}

export default Navbar;
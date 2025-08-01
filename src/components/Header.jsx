function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">PROWEB</div>
        <ul>
          <li><a href="#about">Обо мне</a></li>
          <li><a href="#skills">Мои работы</a></li>
          <li><a href="#contacts">Контакты</a></li>
        </ul>
      </nav>
      <div className="hero">
        <h1>Добро пожаловать на мой сайт</h1>
        <button>Позвонить</button>
      </div>
    </header>
  );
}

export default Header;
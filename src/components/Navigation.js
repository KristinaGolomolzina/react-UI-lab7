import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Form, Button } from 'react-bootstrap';
import { ThemeContext } from './ThemeContext';
import UserProfile from './UserProfile'

function Navigation({ isLoggedIn, onLogout, onMenuToggle }) {
  const location = useLocation();
  const { isDark, toggleTheme } = useContext(ThemeContext);

  if (!isLoggedIn) {
    return null;
  }

  return (
    <Navbar 
      bg={isDark ? "dark" : "light"} 
      variant={isDark ? "dark" : "light"}
      expand="lg"
      className="mb-3"
    >
      <Container>
        {/* Кнопка меню передает onMenuToggle*/}
        <Button 
          variant="outline-secondary"
          onClick={onMenuToggle}
          className="me-2"
        >
          Меню
        </Button>

        <Navbar.Brand as={Link} to="/" className="fw-bold">
          Моё приложение
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          {/* Навигация */}
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/"
              active={location.pathname === '/'}
            >
              Главная
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/about"
              active={location.pathname === '/about'}
            >
              О себе
            </Nav.Link>
          </Nav>

          {/* Переключатель темы и профиль */}
          <Nav className="align-items-center">
            <Form.Check 
              type="switch"
              id="theme-switch"
              label={isDark ? "🌙" : "☀️"}
              checked={isDark}
              onChange={toggleTheme}
              className="me-3"
            />
            
            <UserProfile onLogout={onLogout} />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
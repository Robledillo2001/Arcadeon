import { useState } from 'react';
import styles from '../styles/Header.module.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      {/* Botón hamburguesa + Logo y Marca */}
      <div className={styles.brandGroup}>
        <button
          type="button"
          className={styles.menuBtn}
          aria-label="Abrir menú de navegación"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

        <div className={styles.brand} onClick={closeMenu}>
          <div className={styles.logoWrapper}>
            <i className="fa-solid fa-gamepad"></i>
          </div>
          <h3 className={styles.title}>Arcadeon</h3>
        </div>
      </div>

      {/* Navegación (en escritorio en línea; en tablet y móvil desplegable) */}
      <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
        <ul className={styles.navList}>
          <li className={styles.navItem} onClick={closeMenu}>Tienda</li>
          <li className={`${styles.navItem} ${styles.active}`} onClick={closeMenu}>Categorías</li>
          <li className={styles.navItem} onClick={closeMenu}>Comunidad</li>
          <li className={styles.navItem} onClick={closeMenu}>Amigos</li>
          <li className={styles.navItem} onClick={closeMenu}>Biblioteca</li>
        </ul>
      </nav>

      {/* Buscador único (en móvil ocupa su propia fila debajo) */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          closeMenu();
        }}
        className={styles.searchForm}
      >
        <button type="submit" className={styles.searchBtn} aria-label="Buscar">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        <input
          type="text"
          placeholder="Buscar juegos por nombre..."
          className={styles.searchInput}
        />
        <kbd className={styles.shortcut}>Ctrl K</kbd>
      </form>

      {/* Acciones derecha */}
      <div className={styles.actions}>
        <button type="button" className={styles.adminBtn}>
          <i className="fa-solid fa-shield-halved"></i>
          <span>Admin</span>
        </button>

        <button type="button" className={`${styles.iconBtn} ${styles.favBtn}`} aria-label="Favoritos">
          <i className="fa-regular fa-heart"></i>
          <span className={styles.badge}>3</span>
        </button>

        <button type="button" className={`${styles.iconBtn} ${styles.cartBtn}`} aria-label="Carrito">
          <i className="fa-solid fa-cart-shopping"></i>
          <span className={styles.badge}>2</span>
        </button>

        <div className={styles.profile}>
          <img
            src="https://via.placeholder.com/36"
            alt="Avatar de dani_rmr"
            className={styles.avatar}
          />
          <div className={styles.userInfo}>
            <span className={styles.username}>dani_rmr</span>
            <span className={styles.status}>
              <span className={styles.statusDot}></span> En línea
            </span>
          </div>
          <i className={`fa-solid fa-chevron-down ${styles.chevron}`}></i>
        </div>
      </div>
    </header>
  );
}

export default Header;
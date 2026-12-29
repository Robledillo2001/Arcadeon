import styles from '../styles/Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <section className={styles.brandBlock}>
          <div className={styles.brand}>
            <span className={styles.logo}><i className="fa-solid fa-gamepad"></i></span>
            <strong>Arcadeon</strong>
          </div>

          <p>
            Tu tienda de juegos digitales, comunidad y amigos en un solo lugar.
          </p>
        </section>

        <nav className={styles.column} aria-label="Enlaces de tienda">
          <h2>Tienda</h2>
          <a href="#novedades">Novedades</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#tarjetas-regalo">Tarjetas regalo</a>
        </nav>

        <nav className={styles.column} aria-label="Enlaces de comunidad">
          <h2>Comunidad</h2>
          <a href="#foros">Foros</a>
          <a href="#amigos">Amigos</a>
          <a href="#desarrolladores">Desarrolladores</a>
        </nav>

        <nav className={styles.column} aria-label="Enlaces de ayuda">
          <h2>Ayuda</h2>
          <a href="#soporte">Soporte</a>
          <a href="#reembolsos">Reembolsos</a>
          <a href="#privacidad">Privacidad</a>
        </nav>
      </div>

      <div className={styles.copyright}>
        © 2025 Arcadeon Games S.L. · Todos los precios incluyen IVA
      </div>
    </footer>
  );
}

export default Footer;
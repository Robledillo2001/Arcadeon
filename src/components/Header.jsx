import styles from '../styles/Header.module.css'
function Header() {
    return ( 
        <header className={styles.header}>
            <div className={styles.brand}>
                <img src="" alt="" className={styles.logo}/>
                <h3 className={styles.title}>Arcadeon</h3>
            </div>
            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    <li className={styles.navItem}>Tienda</li>
                    <li className={styles.navItem}>Categorias</li>
                    <li className={styles.navItem}>Comunidad</li>
                    <li className={styles.navItem}>Amigos</li>
                    <li className={styles.navItem}>Biblioteca</li>
                </ul>
            </nav>
            <form action="" className={styles.searchForm}>
                <button className={styles.searchBtn}>
                    <i class="fa-solid fa-magnifying-glass"></i>
                </button>
                <input 
                    type="text" 
                    placeholder="Buscar juegos por nombre..."
                    className={styles.searchInput}
                />
            </form>

            <div>
                <button type="button" className={styles.adminBtn}>
                    <i className="fa-solid fa-shield-halved"></i>
                    <span>Admin</span>
                </button>

                <button type="button" className={styles.iconBtn} aria-label="Favoritos">
                    <i className="fa-regular fa-heart"></i>
                    <span className={styles.badge}>3</span>
                </button>

                <button type="button" className={styles.iconBtn} aria-label="Carrito">
                    <i className="fa-solid fa-cart-shopping"></i>
                    <span className={styles.badge}>2</span>
                </button>

                <div className={styles.profile}>
                    <p className={styles.username}>dani_rmr</p>
                </div>
            </div>

        </header>
     );
}

export default Header;
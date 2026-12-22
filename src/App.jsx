import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import GameCard from './components/Gamecard/GameCard';


function App() {
  return (
    <>
      <Header />

      
       <main>
  <section className="banner">
    <div className="bannerTexto">
      <div className="bannerTags">
        <span className="newTag">✦ Último lanzamiento</span>
        <span>Expansión · RPG</span>
        <span>◷ Salió hace 3 horas</span>
      </div>

      <h1>Ecos de Hierro:<br />Forja Carmesí</h1>

      <p>
        Nueva región, 3 jefes de mundo y 48 piezas de mech.
        La mayor expansión de ForgeLine ya está disponible.
      </p>

      <div className="featuredActions">
        <strong>14,99 €</strong>
        <button className="addButton">🛒 Añadir al carrito</button>
        <button>Ver juego</button>
        <button aria-label="Añadir a favoritos">♡</button>
      </div>
    </div>

    <div className="thumbnails" aria-label="Imágenes del juego">
      <span className="thumb thumbOne" />
      <span className="thumb thumbTwo" />
      <span className="thumb thumbThree" />
      <span className="thumb thumbFour" />
      <button aria-label="Imagen anterior">‹</button>
      <button aria-label="Imagen siguiente">›</button>
    </div>
  </section>
  <GameCard
        
       image="/Images/Fifa27.jpg"
        title="Fifa 27"
        etiqueta="Free to play"
        release="Salió hace 1 semana"
        category="AVENTURA · EXPLORACIÓN"
        rating="4,1"
        price="Gratis"
      />
</main>
      

      <Footer />
    </>
  );
}

export default App;
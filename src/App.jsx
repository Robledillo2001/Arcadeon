import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import GameCard from './components/Gamecard/GameCard';
import Banner from './components/Banner/Banner';

function App() {
  return (
    <>
      <Header />

      <main>
       <Banner image="/Images/gtavi.jpg" />

        <GameCard
          image="/Images/Fifa27.jpg"
          title="FIFA 27"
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
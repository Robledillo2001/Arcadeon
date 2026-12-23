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
        <Banner
          juegos={[
            {
              title: 'GTA VI',
              image: '/Images/gtavi.jpg',
              category: 'Acción · Aventura',
              release: 'Próximamente',
              description: 'Una nueva aventura en Vice City.',
              price: '69,99 €',
            },
            {
              title: 'Street Fighter II',
              image: '/Images/Street Fighter II.png',
              category: 'Lucha',
              release: 'Clásico',
              description: 'Combates entre luchadores legendarios.',
              price: '9,99 €',
           },
            {
              title: 'Final Fight',
              image: '/Images/Final Fight.png',
              category: 'Acción · Lucha',
              release: 'Clásico',
              description: 'Ábrete paso por las calles de la ciudad.',
              price: '9,99 €',
            },
            {
              title: 'Bubble Bobble',
              image: '/Images/Bubble Bobble.png',
              category: 'Arcade · Plataformas',
              release: 'Clásico',
              description: 'Una aventura arcade llena de burbujas.',
              price: '9,99 €',
            },
         ]}
        />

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
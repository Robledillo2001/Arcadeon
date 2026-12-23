import styles from './Banner.module.css';
import Button from '../button/Button';
import {useState} from 'react';

function Banner({ juegos = [], onAdd }) {
    const [indiceSeleccionado, setIndiceSeleccionado] = useState(0);
    const juego = juegos[indiceSeleccionado];

    const irAnterior = () => {
      setIndiceSeleccionado((indiceActual) =>
      indiceActual === 0 ? juegos.length - 1 : indiceActual - 1
      );
    };

    const irSiguiente = () => {
      setIndiceSeleccionado((indiceActual) =>
      indiceActual === juegos.length - 1 ? 0 : indiceActual + 1
      );
    };

  if (!juego) {
    return null;
  }

   
  return (
    <section className={styles.banner}>
      <img className={styles.image} src={juego.image} alt={juego.title} />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.tags}>
          <span className={styles.newTag}>✦ Último lanzamiento</span>
          <span>{juego.category}</span>
          <span>◷ {juego.release}</span>
        </div>

        <h1>{juego.title}</h1>
        <p>{juego.description}</p>

        <div className={styles.actions}>
          <strong>{juego.price}</strong>
          <Button
            view="morado"
            icon="carrito"
            text="Añadir al carrito"
            func={onAdd}
          />
          <Button view="gris" text="Ver juego" />
          <Button view="gris" icon="corazon_vacio" />
        </div>
      </div>

      <div className={styles.gallery} aria-label="Juegos destacados">
        {juegos.slice(0, 4).map((juegoMiniatura, index) => (
          <button
            key={juegoMiniatura.title}
            type="button"
            className={`${styles.miniatura} ${
              indiceSeleccionado === index ? styles.seleccionada : ''
            }`}
            onClick={() => setIndiceSeleccionado(index)} aria-label={`Mostrar ${juegoMiniatura.title}`} 
            >
            <img src={juegoMiniatura.image} alt="" />
          </button>
        ))}

        <Button view="transparente_gris" icon="izquierda" func={irAnterior} />
        <Button view="transparente_gris" icon="derecha" func={irSiguiente}   />
      </div>
   </section>
  );
}

export default Banner;
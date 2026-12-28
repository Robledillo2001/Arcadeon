
import styles from './GameCard.module.css';
import Button from '../button/Button';

function GameCard({ image, title, etiqueta, release, category, rating, price, onAdd }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageArea}>
        <img
          className={styles.cover}
          src={image}
          alt={`Imagen de ${title}`}
        />

        <span className={styles.etiqueta}>{etiqueta}</span>

        <div className={styles.favorite}>
          <Button view="transparente" icon="corazon_vacio" />
        </div>

        <span className={styles.release}>◷ {release}</span>
      </div>

      <div className={styles.content}>
        <div className={styles.details}>
          <span className={styles.category}>{category}</span>
          <span className={styles.rating}>★ {rating}</span>
        </div>

        <h2 className={styles.title}>{title}</h2>

        <div className={styles.bottomRow}>
          <strong className={styles.price}>{price}</strong>
<div className={styles.addButton}>
          <Button
            view="morado_claro"
            icon="carrito"
            text="Añadir"
            func={onAdd}
          />
        </div>
      </div>
</div>
    </article>
  );
}

export default GameCard;
import styles from './GameCard.module.css';

function GameCard({ image, title, etiqueta, release, category, rating, price, onAdd }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageArea}>
        <img className={styles.cover} src={image} alt={`Imagen de ${title}`} />
        <span className={styles.etiqueta}>{etiqueta}</span>
        <button className={styles.favorite} type="button" aria-label="Añadir a favoritos">
          ♡
        </button>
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
          <button className={styles.addButton} type="button" onClick={onAdd}>
            ⬇ Obtener
          </button>
        </div>
      </div>
    </article>
  );
}

export default GameCard;
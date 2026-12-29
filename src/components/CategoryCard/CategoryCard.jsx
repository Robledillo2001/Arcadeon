import styles from "./CategoryCard.module.css";
import Heading from "../Heading/Heading";

function CategoryCard({
  name,
  icon,
  count,
  image,
  isActive = false,
  onSelect,
}) {
  const cardStyle = {
    "--bg-imagen": image ? `url("${image}")` : "none",
  };

  return (
    <button
      type="button"
      style={cardStyle}
      onClick={onSelect}
      aria-pressed={isActive}
      className={`${styles.wrapper} ${isActive ? styles.activa : ""}`}
    >
      <span className={styles.fondo} aria-hidden="true" />

      <span className={styles.contenido}>
        <ion-icon name={icon} aria-hidden="true" />
        <Heading level={3} view="sinMargen">
          {name}
        </Heading>
        <span className={styles.contador}>{count} juegos</span>
      </span>
    </button>
  );
}

export default CategoryCard;
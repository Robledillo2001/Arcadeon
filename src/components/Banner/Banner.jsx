import styles from './Banner.module.css';
import Button from '../button/Button';

function Banner({
  image,
  title = 'GTA VI',
  category = 'Simulación · Espacio',
  release = 'Salió hace 2 días',
  description = 'Jason y Lucía siempre han sabido que tienen todas las de perder, pero, cuando un golpe que parecía fácil sale mal, se ven atrapados en el lado más oscuro del lugar más soleado de EE. UU., en medio de una conspiración criminal que se extiende por todo el estado de Leónida, y obligados a depender más que nunca el uno del otro si quieren salir con vida.',
  price = '29,99 €',
  onAdd,
}) {
  return (
    <section className={styles.banner}>
      <img className={styles.image} src={image} alt="" />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.tags}>
          <span className={styles.newTag}>✦ Último lanzamiento</span>
          <span>{category}</span>
          <span>◷ {release}</span>
        </div>

        <h1>{title}</h1>
        <p>{description}</p>

        <div className={styles.actions}>
          <strong>{price}</strong>
          <Button
            view="morado"
            icon="carrito"
            text="Añadir al carrito"
            func={onAdd}
          />
          <Button view="gris" text="Ver juego" />
          <Button view="transparente" icon="corazon_vacio" />
        </div>
      </div>

      <div className={styles.gallery} aria-label="Imágenes del juego">
        <span className={styles.thumbOne} />
        <span className={styles.thumbTwo} />
        <span className={styles.thumbThree} />
        <span className={styles.thumbFour} />
        <Button view="transparente" icon="izquierda" />
        <Button view="transparente" icon="derecha" />
      </div>
    </section>
  );
}

export default Banner;
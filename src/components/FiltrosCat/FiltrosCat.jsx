import { useEffect, useState } from "react";
import styles from "./FiltrosCat.module.css";
import Heading from "../Heading/Heading";
import Button from "../button/Button";

function FiltrosCat({
  categoriaActiva: categoriaProp,
  onSelectCategoria,
}) {
  const [categorias, setCategorias] = useState([]);
  const [categoriaInterna, setCategoriaInterna] = useState("Todos");

  const activaActual = categoriaProp ?? categoriaInterna;

  useEffect(() => {
    fetch("/categorias.json")
      .then((response) => response.json())
      .then((data) => setCategorias(data.categorias ?? []))
      .catch((error) => console.error("Error:", error));
  }, []);

  const seleccionarCategoria = (nombre) => {
    if (onSelectCategoria) {
      onSelectCategoria(nombre);
    } else {
      setCategoriaInterna(nombre);
    }
  };

  return (
    <div className={styles.filtros} role="tablist" aria-label="Categorías">
      {categorias.map((categoria) => {
        const esActiva = categoria.nombre === activaActual;

        return (
          <Button
            key={categoria.nombre}
            view={esActiva ? "morado" : "transparente_gris"}
            className={`${styles.categoria} ${esActiva ? styles.activa : ""}`}
            func={() => seleccionarCategoria(categoria.nombre)}
            text={
              <>
                <ion-icon name={categoria.icono} aria-hidden="true" />
                <Heading level={3} view="sinMargen">
                  {categoria.nombre}
                </Heading>
                <span className={styles.contador}>{categoria.juegos}</span>
              </>
            }
          />
        );
      })}
    </div>
  );
}

export default FiltrosCat;
import { useEffect, useState } from "react";
import styles from "./FiltrosCat.module.css";
import Heading from "../Heading/Heading";
function FiltrosCat() {
    const [categorias, setCategorias] = useState([]);
    const [categoriaActiva, setCategoriaActiva] = useState("Todos");

    useEffect(() => {
        fetch("/categorias.json")
        .then((response) => response.json())
        .then((data) => setCategorias(data.categorias ?? []))
        .catch((error) => console.error("Error:", error));
    }, []);
    return ( 
        <div className={styles.filtros} role="tablist" aria-label="Categorías">
        {categorias.map((categoria) => {
          const esActiva = categoria.nombre === categoriaActiva;

          return (
            <button
              key={categoria.nombre}
              type="button"
              role="tab"
              aria-selected={esActiva}
              onClick={() => setCategoriaActiva(categoria.nombre)}
              className={`${styles.categoria} ${esActiva ? styles.activa : ""}`}
            >
              <ion-icon name={categoria.icono} aria-hidden="true" />
              <Heading level={3}>{categoria.nombre}</Heading>
              <span className={styles.contador}>{categoria.juegos}</span>
            </button>
          );
        })}
      </div>
     );
}

export default FiltrosCat;
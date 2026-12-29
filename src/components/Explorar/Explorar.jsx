import { useEffect, useState } from "react";
import "ionicons";
import styles from "./Explorar.module.css";
import Heading from "../Heading/Heading";
import CategoryCard from "../CategoryCard/CategoryCard";

function normalizar(texto = "") {
  return String(texto)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Explorar({ categoriaActiva: categoriaProp, onSelectCategoria }) {
  const [categorias, setCategorias] = useState([]);
  const [categoriaInterna, setCategoriaInterna] = useState(null);
  const [cargando, setCargando] = useState(true);

  const activaActual =
    categoriaProp !== undefined ? categoriaProp : categoriaInterna;

  useEffect(() => {
    const controller = new AbortController();

    fetch("/categorias.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) =>
        setCategorias(Array.isArray(data?.categorias) ? data.categorias : [])
      )
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Error cargando categorías:", error);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, []);

  const handleSelect = (nombre) => {
    const esMisma = normalizar(activaActual) === normalizar(nombre);
    const siguiente = esMisma ? null : nombre;

    if (categoriaProp === undefined) {
      setCategoriaInterna(siguiente);
    }

    onSelectCategoria?.(siguiente ?? "Todos");
  };

  return (
    <section className={styles.xplore}>
      <div className={styles.cabecera}>
        <Heading level={1} view="sinMargen">
          Explorar por categoría
        </Heading>
        <p className={styles.descripcion}>
          Catálogo organizado según los juegos disponibles en la tienda. Elige
          una categoría y afina con los filtros.
        </p>
      </div>

      {cargando ? (
        <p className={styles.estado}>Cargando categorías...</p>
      ) : categorias.length === 0 ? (
        <p className={styles.estado}>No hay categorías disponibles.</p>
      ) : (
        <div className={styles.categorias}>
          {categorias.map((categoria) => {
            const activaNorm = normalizar(activaActual);
            const esActiva =
              activaNorm !== "" &&
              activaNorm !== "todos" &&
              activaNorm === normalizar(categoria.nombre);

            return (
              <CategoryCard
                key={categoria.nombre}
                name={categoria.nombre}
                icon={categoria.icono}
                count={categoria.juegos}
                image={categoria.imagen}
                isActive={esActiva}
                onSelect={() => handleSelect(categoria.nombre)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Explorar;
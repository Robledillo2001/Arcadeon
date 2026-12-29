import { useEffect, useState } from "react";
import styles from "./Catalogo.module.css";
import CatalogoForm from "../CatalogoForm/CatalogoForm";
import Heading from "../Heading/Heading";
import FiltrosCat from "../FiltrosCat/FiltrosCat";
import GameCard from "../Gamecard/GameCard";

const FILTROS_INICIALES = {
  precioMax: 80,
  idiomas: [],
  generosOcultos: [],
  valoracionMin: 0,
  soloOfertas: false,
  ocultarMas18: false,
  ocultarPropios: false,
};

function formatearEuro(valor) {
  return `${Number(valor).toFixed(2).replace(".", ",")} €`;
}

function normalizar(texto = "") {
  return String(texto)
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Catalogo({ categoriaActiva: categoriaProp, onChangeCategoria }) {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [categoriaInterna, setCategoriaInterna] = useState("Todos");
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [orden, setOrden] = useState("relevancia");
  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  const categoriaActiva = categoriaProp ?? categoriaInterna;

  const actualizarCategoria = (nuevaCat) => {
    if (onChangeCategoria) {
      onChangeCategoria(nuevaCat);
    } else {
      setCategoriaInterna(nuevaCat);
    }
  };

  useEffect(() => {
    fetch("/juegos.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data) => setJuegos(Array.isArray(data?.juegos) ? data.juegos : []))
      .catch((error) => console.error("Error cargando juegos", error))
      .finally(() => setCargando(false));
  }, []);

  const cambioFiltro = (campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
  };

  const resetFiltro = () => {
    setFiltros(FILTROS_INICIALES);
    actualizarCategoria("Todos");
    setOrden("relevancia");
  };

  const filtroFav = (id) => {
    setFavoritos((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addJuego = (juego) => {
    setCarrito((prev) =>
      prev.some((item) => item.id === juego.id) ? prev : [...prev, juego]
    );
  };

  const juegosFiltrados = juegos.filter((juego) => {
    if (
      normalizar(categoriaActiva) !== "todos" &&
      normalizar(juego.categoria) !== normalizar(categoriaActiva)
    ) {
      return false;
    }
    if (juego.precio > filtros.precioMax) return false;
    if (
      filtros.idiomas.length > 0 &&
      !filtros.idiomas.every((codigo) => juego.idiomas?.includes(codigo))
    ) {
      return false;
    }
    if (
      filtros.generosOcultos.length > 0 &&
      juego.generos?.some((genero) => filtros.generosOcultos.includes(genero))
    ) {
      return false;
    }
    if (juego.valoracion < filtros.valoracionMin) return false;
    if (filtros.soloOfertas && !juego.descuento) return false;
    if (filtros.ocultarMas18 && juego.esMas18) return false;
    if (filtros.ocultarPropios && juego.loTengo) return false;

    return true;
  });

  const juegosVisibles = [...juegosFiltrados].sort((a, b) => {
    if (orden === "precio-asc") return a.precio - b.precio;
    if (orden === "precio-desc") return b.precio - a.precio;
    if (orden === "valoracion") return b.valoracion - a.valoracion;
    return 0;
  });

  return (
    <section className={styles.catalogo}>
      <Heading
        level={2}
        view="sinMargen"
        className={styles.tituloSeccion}
      >
        Catálogo
      </Heading>
      <p className={styles.subtitulo}>
        Filtra por categoría, idioma, precio o géneros que no te interesan
      </p>

      <FiltrosCat
        categoriaActiva={categoriaActiva}
        onSelectCategoria={actualizarCategoria}
      />

      <div className={styles.contenido}>
        <CatalogoForm
          filtros={filtros}
          onChange={cambioFiltro}
          onReset={resetFiltro}
        />

        <div className={styles.zonaJuegos}>
          <div className={styles.barraResultados}>
            <span className={styles.totalResultados}>
              {juegosVisibles.length}{" "}
              {juegosVisibles.length === 1 ? "resultado" : "resultados"}
              {carrito.length > 0 && ` · ${carrito.length} en carrito`}
            </span>

            <select
              aria-label="Ordenar juegos"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className={styles.selectOrden}
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="valoracion">Mejor valorados</option>
            </select>
          </div>

          {cargando ? (
            <p className={styles.vacio}>Cargando juegos...</p>
          ) : juegosVisibles.length === 0 ? (
            <p className={styles.vacio}>
              No hay juegos que coincidan con los filtros seleccionados.
            </p>
          ) : (
            <div className={styles.gridJuegos}>
              {juegosVisibles.map((juego) => {
                const esGratis = juego.precio === 0;
                const esFavorito = favoritos.includes(juego.id);
                const enCarrito = carrito.some((item) => item.id === juego.id);

                const etiqueta = juego.descuento
                  ? `${juego.descuento}%`
                  : juego.badge ?? "";

                const categoriaTexto =
                  Array.isArray(juego.generos) && juego.generos.length > 0
                    ? juego.generos.join(" · ")
                    : juego.categoria;

                const textoBoton = enCarrito
                  ? "En carrito"
                  : esGratis
                    ? "Obtener"
                    : "Añadir";

                return (
                  <GameCard
                    key={juego.id}
                    image={juego.imagen}
                    title={juego.titulo}
                    etiqueta={etiqueta}
                    release={juego.fechaLanzamiento ?? juego.release ?? ""}
                    category={categoriaTexto}
                    rating={Number(juego.valoracion).toFixed(1).replace(".", ",")}
                    price={esGratis ? "Gratis" : formatearEuro(juego.precio)}
                    isFavourite={esFavorito}
                    onToggleFavorite={() => filtroFav(juego.id)}
                    addText={textoBoton}
                    onAdd={() => addJuego(juego)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Catalogo;
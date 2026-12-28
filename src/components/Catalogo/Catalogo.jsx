import { useEffect, useState } from "react";
import styles from "./Catalogo.module.css";
import CatalogoForm from "../CatalogoForm/CatalogoForm";
import Heading from "../Heading/Heading";
import FiltrosCat from "../FiltrosCat/FiltrosCat";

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

function Catalogo() {
  const [juegos, setJuegos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [filtros, setFiltros] = useState(FILTROS_INICIALES);
  const [orden, setOrden] = useState("relevancia");
  const [favoritos, setFavoritos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    fetch("/juegos.json")
      .then((response) => response.json())
      .then((data) => setJuegos(data.juegos ?? []))
      .catch((error) => console.error("Error cargando juegos", error))
      .finally(() => setCargando(false));
  }, []);

  const cambioFiltro = (campo, valor) => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }));
  };

  const resetFiltro = () => {
    setFiltros(FILTROS_INICIALES);
    setCategoriaActiva("Todos");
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
    if (categoriaActiva !== "Todos" && juego.categoria !== categoriaActiva) {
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
      <Heading children="Catálogo" level={2} view="sinMargen" className={styles.tituloSeccion}/>
      <p className={styles.subtitulo}>
        Filtra por categoría, idioma, precio o géneros que no te interesan
      </p>

      <FiltrosCat
        categoriaActiva={categoriaActiva}
        onSelectCategoria={setCategoriaActiva}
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
                const idiomas = Array.isArray(juego.idiomas) ? juego.idiomas : [];
                const idiomasVisibles = idiomas.slice(0, 3);
                const idiomasExtra = Math.max(0, idiomas.length - 3);

                return (
                  <article key={juego.id} className={styles.card}>
                    <div className={styles.portadaWrap}>
                      <img
                        src={juego.imagen}
                        alt={juego.titulo}
                        className={styles.portada}
                        loading="lazy"
                      />

                      {juego.descuento ? (
                        <span className={`${styles.badge} ${styles.badgeDescuento}`}>
                          -{juego.descuento}%
                        </span>
                      ) : (
                        juego.badge && (
                          <span className={`${styles.badge} ${styles.badgeEstado}`}>
                            {juego.badge}
                          </span>
                        )
                      )}

                      <button
                        type="button"
                        aria-label={
                          esFavorito
                            ? `Quitar ${juego.titulo} de favoritos`
                            : `Añadir ${juego.titulo} a favoritos`
                        }
                        onClick={() => filtroFav(juego.id)}
                        className={`${styles.favorito} ${
                          esFavorito ? styles.favoritoActivo : ""
                        }`}
                      >
                        <ion-icon
                          name={esFavorito ? "heart" : "heart-outline"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className={styles.cuerpo}>
                      <p className={styles.generos}>
                        {Array.isArray(juego.generos)
                          ? juego.generos.join(" · ")
                          : ""}
                      </p>

                      <Heading level={3}>{juego.titulo}</Heading>

                      <div className={styles.meta}>
                        <span className={styles.valoracion}>
                          <ion-icon name="star" aria-hidden="true" />
                          {Number(juego.valoracion).toFixed(1).replace(".", ",")}
                          <span className={styles.resenas}>({juego.resenas})</span>
                        </span>

                        <div className={styles.idiomas}>
                          {idiomasVisibles.map((codigo) => (
                            <span key={codigo} className={styles.codigoIdioma}>
                              {codigo}
                            </span>
                          ))}
                          {idiomasExtra > 0 && (
                            <span className={styles.codigoIdioma}>
                              +{idiomasExtra}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className={styles.pie}>
                        <div className={styles.precios}>
                          {!esGratis && juego.precioAnterior != null && (
                            <span className={styles.tachado}>
                              {formatearEuro(juego.precioAnterior)}
                            </span>
                          )}
                          <span className={styles.precioActual}>
                            {esGratis ? "Gratis" : formatearEuro(juego.precio)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => addJuego(juego)}
                          className={styles.btnAccion}
                        >
                          <ion-icon
                            name={esGratis ? "download-outline" : "cart-outline"}
                            aria-hidden="true"
                          />
                          {enCarrito
                            ? "En carrito"
                            : esGratis
                              ? "Obtener"
                              : "Añadir"}
                        </button>
                      </div>
                    </div>
                  </article>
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
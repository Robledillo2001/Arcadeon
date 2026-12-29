import styles from "./CatalogoForm.module.css";
import Button from "../button/Button"; // ajusta la ruta según tu carpeta

const IDIOMAS = [
  { codigo: "ES", nombre: "Español", count: "1.802" },
  { codigo: "EN", nombre: "Inglés", count: "2.390" },
  { codigo: "JA", nombre: "Japonés", count: "611" },
  { codigo: "FR", nombre: "Francés", count: "1.120" },
];

const GENEROS_OCULTABLES = [
  "Terror",
  "Deportes",
  "Carreras",
  "Acción",
  "Estrategia",
  "Simulación",
];

const VALORACIONES = [
  { valor: 0, etiqueta: "Todas" },
  { valor: 4, etiqueta: "4+" },
  { valor: 4.5, etiqueta: "4,5+" },
  { valor: 4.8, etiqueta: "4,8+" },
];

const FILTROS_POR_DEFECTO = {
  precioMax: 80,
  idiomas: [],
  generosOcultos: [],
  valoracionMin: 0,
  soloOfertas: false,
  ocultarMas18: false,
  ocultarPropios: false,
};

function CatalogoForm({
  filtros = FILTROS_POR_DEFECTO,
  onChange = () => {},
  onReset = () => {},
}) {
  const estadoFiltros = {
    ...FILTROS_POR_DEFECTO,
    ...(filtros ?? {}),
    idiomas: Array.isArray(filtros?.idiomas) ? filtros.idiomas : [],
    generosOcultos: Array.isArray(filtros?.generosOcultos)
      ? filtros.generosOcultos
      : [],
  };

  const toggleLista = (campo, item) => {
    const actual = estadoFiltros[campo];
    const siguiente = actual.includes(item)
      ? actual.filter((x) => x !== item)
      : [...actual, item];
    onChange(campo, siguiente);
  };

  return (
    <form className={styles.sidebar} onSubmit={(e) => e.preventDefault()}>
      {/* Cabecera */}
      <div className={styles.cabecera}>
        <span className={styles.titulo}>
          <ion-icon name="options-outline" aria-hidden="true" />
          Filtros
        </span>
        <Button
          view="invisible"
          text="Restablecer"
          func={onReset}
          className={styles.reset}
        />
      </div>

      {/* Precio máximo */}
      <div className={styles.bloque}>
        <div className={styles.filaLabel}>
          <label htmlFor="precio-max" className={styles.label}>
            PRECIO MÁXIMO
          </label>
          <span className={styles.valorDestacado}>
            {estadoFiltros.precioMax} €
          </span>
        </div>
        <input
          id="precio-max"
          type="range"
          min={0}
          max={80}
          step={1}
          value={estadoFiltros.precioMax}
          onChange={(e) => onChange("precioMax", Number(e.target.value))}
          className={styles.slider}
        />
        <div className={styles.extremos}>
          <span>Gratis</span>
          <span>80 €</span>
        </div>
      </div>

      {/* Idioma disponible */}
      <div className={styles.bloque}>
        <p className={styles.label}>IDIOMA DISPONIBLE</p>
        <ul className={styles.listaCheck}>
          {IDIOMAS.map((idioma) => {
            const marcado = estadoFiltros.idiomas.includes(idioma.codigo);
            return (
              <li key={idioma.codigo}>
                <label className={styles.checkItem}>
                  <input
                    type="checkbox"
                    checked={marcado}
                    onChange={() => toggleLista("idiomas", idioma.codigo)}
                  />
                  <span className={styles.checkBox} aria-hidden="true" />
                  <span className={styles.checkTexto}>{idioma.nombre}</span>
                  <span className={styles.count}>{idioma.count}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Ocultar géneros */}
      <div className={styles.bloque}>
        <p className={styles.label}>OCULTAR GÉNEROS</p>
        <p className={styles.ayuda}>No mostrar resultados que no te interesan</p>
        <div className={styles.chipsGenero}>
          {GENEROS_OCULTABLES.map((genero) => {
            const oculto = estadoFiltros.generosOcultos.includes(genero);
            return (
              <Button
                key={genero}
                view={oculto ? "morado_claro" : "transparente_gris"}
                text={genero}
                func={() => toggleLista("generosOcultos", genero)}
                className={`${styles.chip} ${oculto ? styles.chipActivo : ""}`}
              />
            );
          })}
        </div>
      </div>

      {/* Valoración mínima */}
      <div className={styles.bloque}>
        <p className={styles.label}>VALORACIÓN MÍNIMA</p>
        <div className={styles.segmentado}>
          {VALORACIONES.map((item) => {
            const activa = estadoFiltros.valoracionMin === item.valor;
            return (
              <Button
                key={item.etiqueta}
                view={activa ? "morado" : "transparente_gris"}
                text={item.etiqueta}
                func={() => onChange("valoracionMin", item.valor)}
                className={`${styles.segBtn} ${activa ? styles.segActiva : ""}`}
              />
            );
          })}
        </div>
      </div>

      {/* Switches */}
      <div className={styles.bloqueToggles}>
        {[
          { key: "soloOfertas", label: "Solo ofertas" },
          { key: "ocultarMas18", label: "Ocultar contenido +18" },
          { key: "ocultarPropios", label: "Ocultar los que ya tengo" },
        ].map((toggle) => {
          const encendido = Boolean(estadoFiltros[toggle.key]);
          return (
            <label key={toggle.key} className={styles.toggleFila}>
              <span>{toggle.label}</span>
              <input
                type="checkbox"
                checked={encendido}
                onChange={(e) => onChange(toggle.key, e.target.checked)}
                className={styles.srOnly}
              />
              <span
                className={`${styles.switch} ${encendido ? styles.switchOn : ""}`}
                aria-hidden="true"
              />
            </label>
          );
        })}
      </div>
    </form>
  );
}

export default CatalogoForm;
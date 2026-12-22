import styles from "./Explorar.module.css"
import {useEffect, useState } from "react";
import "ionicons";
import Heading from "../Heading/Heading";

function Explorar() {
    const [categorias, setCategorias]= useState([]);

    useEffect(()=>{
        fetch("/categorias.json")
        .then(response =>response.json())
        .then(data => setCategorias(data.categorias))
        .catch(error => console.error("Error:", error))
    },[]);
    return ( 
        <section className={styles.xplore}>
            <Heading level={1}>Explorar por categoria</Heading>
            <p>Catalogo organizado segun los juegos disponibles en la tienda. Elige una categoria y afina con los filtros.</p>

            <div className={styles.categorias}>
                {categorias.map((categoria)=>(
                    <div 
                        className={styles.categoria} 
                        key={categoria.nombre}
                        style={{
                            "--bg-imagen": categoria.imagen
                                ? `url("${categoria.imagen}")`
                                : "none",
                        }}
                    >
                        <ion-icon name={categoria.icono}></ion-icon>
                        <Heading level={3}>
                            {categoria.nombre}
                        </Heading>
                        <span>{categoria.juegos} Juegos</span>
                    </div>
                ))}
            </div>
        </section>
     );
}

export default Explorar;
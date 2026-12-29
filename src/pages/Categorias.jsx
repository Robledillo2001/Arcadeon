import { useRef, useState } from "react";
import Explorar from '../components/Explorar/Explorar';
import Catalogo from "../components/Catalogo/Catalogo";

function Categorias() {
    const [categoriaActiva, setCategoriaActiva] = useState("Todos");
    const catalogoRef = useRef(null);

    const handleSelectCategoria = (nombre) => {
            setCategoriaActiva((prev) => {
            if (!nombre || nombre === "Todos") return "Todos";
            return prev === nombre ? "Todos" : nombre;
        });

        catalogoRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        });
    };
    return (
        <>
            <Explorar
                categoriaActiva={categoriaActiva}
                onSelectCategoria={handleSelectCategoria}
            />
            <Catalogo
                categoriaActiva={categoriaActiva}
                onChangeCategoria={setCategoriaActiva}
            />
        </>
    );
}

export default Categorias;

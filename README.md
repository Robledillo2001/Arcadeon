# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
"# Arcadeon" 
"# Arcadeon" 


## ----------------------------------------------------- COMPONENTES -----------------------------------------------------

## Componente Button 

El componente Button crea un boton con estilos ya predeterminados e iconos.

Como se importa:

import Button from "../components/button/Button"

Como se utilizar:

- Button tiene 4 parametros:

    - view={} (sirver para darle estilos selecciona solo uno y utiliza correctamente su nombre):
        - flex
        - morado
        - morado_claro
        - invisible
        - invisible_borrar
        - gris 
        - transparente
        - transparente_gris
    
    - icon={} (siver para poner un icono):
        - basura
        - perfil
        - regalo
        - corazon_vacio 
        - carrito
        - izquierda
        - derecha

    - text={} (sirver para ponerle un texto)

    - func={} (aqui pasaremos la funcion onClick)


Ejemplo:

    <Button view={"invisible"} icon={"corazon_vacio" } text={"Mover a deseos"} func={() => onLike(product)} />





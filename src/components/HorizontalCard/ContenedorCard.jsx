import { useState, useEffect } from "react"
import HorizontalCard from "./HorizontalCard"
import styles from "./ContenedorCard.module.css"

function ContenedorCard () {

    const [products , setProducts] = useState([])
    const [isFor, setisFor] = useState([])
    useEffect(() => {
        fetch('/product.json')
        .then((res) => res.json())
        .then((data) => {
            setProducts(data) 
            console.log("Productos cargados: " + data)
            }
            )
    }, [])



    return (
        <>
            <section className={styles.container}>
                {products.map((product) => <HorizontalCard key={product.id}  {...product}/>)}
            </section>
        </>
    )
}

export default ContenedorCard
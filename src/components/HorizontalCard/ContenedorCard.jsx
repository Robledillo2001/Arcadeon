import { useState, useEffect } from "react"
import HorizontalCard from "./HorizontalCard"

function ContenedorCard () {

    const [products , setProducts] = useState([])
    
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
            <section>
                {products.map((product) => <HorizontalCard key={product.id} {...product}/>)}
            </section>
        </>
    )
}

export default ContenedorCard
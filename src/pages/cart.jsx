import { useState, useEffect } from 'react'
import Header from "../components/Header"
import HorizontalCard from "../components/HorizontalCard/HorizontalCard"
import classNames from 'classnames'
import styles from './Cart.module.css'
import Button from '../components/button/Button'



export default function Cart(){
    
    // Guardamos en productos los productos de la base de datos
    const [products, setProducts] = useState([]) 
    const [cart, setCart] = useState([])
    const [isLike, setLike] = useState([])

    useEffect(() => {
        fetch('/product.json')
        .then((res) => res.json())
        .then((data) => {setProducts(data), console.log(data)})
    },[])

    const addCart = (data) => {
        setCart((prevCart) => [...prevCart, data])
    }

    const deleteCart = (data) => {
        // cambiar setProducts y products a Cart esto es para probar si funciona
        setProducts(products.filter((e) => e.id !== data.id))
    }

    const addLike = (data) => {
        setProducts((prevLike) => [...prevLike, data])
    }



    useEffect(() => {
        console.log(isLike)
    },[isLike])

    return(
        <>
            <Header/>
            <main className={classNames(styles.main_con)}>
                <section className={classNames('inter_body',styles.sec_con)}>
                    <span className={classNames(styles.n, styles.active)}>1</span>
                    <span className={classNames(styles.span_text, styles.active)}>Carrito</span>
                    <span className={classNames(styles.line)}></span>
                    <span className={styles.n}>2</span>
                    <span className={classNames( styles.span_text)}>Pago</span>
                    <span className={classNames(styles.line)}></span>
                    <span className={styles.n}>3</span>
                    <span className={classNames(styles.span_text)}>Confirmación</span>
                </section>
                <section className={classNames(styles.grid_title)}>
                    <div className={classNames(styles.grid_1)}>
                        <h1 className={classNames('inter_title')}>Tu carrito</h1>
                        <p className={classNames('mutedText')}> { products.length } { products.length === 1 ? "producto" : "productos"}</p>
                    </div>
                    <div className={classNames(styles.select_con, styles.grid_2)}>
                        <label className={classNames('inter_body', styles.label_drop)} htmlFor="pais">Ordenar por</label>
                        <select className={classNames(styles.drop)} name="" id="pais"> 
                            <option value="">Fecha añadido <i className={classNames("fa-solid fa-angle-down")}></i></option>
                            <option value="">Precio: mayor a menor</option>
                            <option value="">Precio: menor a mayor</option>
                            <option value="">Nombre (A-Z)</option>
                        </select>
                        {/* <Button view={"flex"} text={"Vaciar"} icon={"basura" } />
                        <Button view={"morado"} text={"Vaciar"} icon={"basura" } />
                        <Button view={"morado_claro"} text={"Vaciar"} icon={"basura" } />
                        <Button view={"invisible"} text={"Vaciar"} icon={"basura" } /> */}
                        <Button view={"invisible_borrar"} text={"Vaciar"} icon={"basura" } />
                        {/* <Button view={"gris"} text={"Vaciar"} icon={"basura" } />
                        <Button view={"transparente"} text={"Vaciar"} icon={"basura" } />
                        <Button view={"transparente_gris"} text={"Vaciar"} icon={"basura" } /> */}
                    </div>
                </section>
                <section className={classNames(styles.cart_con)}>
                    
                    { products.map((product, i) => 
                        <HorizontalCard key={i} {...product} onLike={addLike} onCart={addCart} onDelete={deleteCart}/>
                        )
                    }
                </section>
            </main>
        </>
    );
}
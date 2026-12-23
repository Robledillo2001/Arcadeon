import classNames from "classnames";
import styles from './Button.module.css'


export default function Button({view, icon, text, type="button", disabled=false, func}){

    const estilos = {
        'flex' : [styles.btn_flex, styles.purple, 'inter_body', 'textWhite'],
        'morado' : [styles.btn, styles.purple, 'inter_body', 'textWhite'],
        'morado_claro' : [styles.btn, styles.purple_light, 'inter_body', 'textPurple'], 
        'invisible': [styles.btn , styles.invisible, 'inter_body', 'mutedText'],
        'invisible_borrar': [styles.btn, styles.danger, 'inter_gray'],
        'gris': [styles.btn, styles.gray, styles.borderWhite, 'inter_body', 'textWhite'],
        'transparente': [styles.btn, styles.transparent, 'inter_body', 'textWhite'],
        'transparente_gris' : [styles.btn, styles.transparent_gray, 'inter_body', 'textWhite']
    }


    const icons = { 
        'basura': "fa-regular fa-trash-can",
        'perfil': "fa-regular fa-user",
        'regalo': "fa-solid fa-gift",
        'corazon_vacio': "fa-regular fa-heart",
        'carrito' : "fa-solid fa-cart-shopping",
        'izquierda': "fa-solid fa-chevron-left",
        'derecha': "fa-solid fa-chevron-right"
        }
   





    return (
        
        <button onClick={func}  className={classNames(estilos[view])} type={type} disabled={disabled}>{ icons[icon] && <i className={icons[icon]}></i> }{text}</button>
        
    )
}
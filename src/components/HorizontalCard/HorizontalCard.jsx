
import Button from '../button/Button'
import styles from './HorizontalCard.module.css'
import SwitchButton from '../switchbutton/SwitchButton'

function HorizontalCard ({ onLike, onDelete, ...product}) {



    return (
        <>
        <article className={styles.card}>
            <img className={styles.img} src={product.image} alt={product.title} />
            <div className={styles.info_con}>
                <div className={styles.info}>
                    <div>
                        <h3 className={` inter_subtitle ${styles.accentText} ${styles.genre}`}>{ product.genre } - {product.edition} </h3>
                        <h2 className={` inter_price ${styles.titleText} ${styles.title} `}>{product.title}</h2>
                        <p className={` inter_body ${styles.mutedText} ${styles.platform}`}> { product.platform.map((plat, i) => ( <span key={i}><i className={plat.icon}></i> {plat.platform} { i === 0 ? "-": ""} </span>)  )} </p>
                    </div>
                    <div className={styles.price_box}>
                        <span className={` inter_price ${styles.titleText} ${styles.price}`}>{product.price} $</span>
                    </div>
                </div>
                <div className={styles.buttons}>        
                    {/* componente switch */}
                    <SwitchButton text={['Para mi', 'Regalo']} value={['personal','gift']} icon={["fa-regular fa-user", "fa-solid fa-gift"]} />
                    <div className={styles.btn_con}>
                        <Button view={"invisible"} text={"Mover a deseos"} icon={"corazon_vacio" } func={() => onLike(product)} />
                        <Button view={"invisible_borrar"} icon={"basura"} func={() => onDelete(product)} />
                    </div>
                </div>
            </div>
        </article>
        </>
    )
}

export default HorizontalCard


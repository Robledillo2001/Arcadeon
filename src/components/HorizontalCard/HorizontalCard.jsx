
import styles from './HorizontalCard.module.css'
import SwitchButton from './SwitchButton'

function HorizontalCard ({image, title, genre, edition, platform, price}) {



    return (
        <>
        <article className={styles.card}>
            <img className={styles.img} src={image} alt={title} />
            <div className={styles.info_con}>
                <div className={styles.info}>
                    <div>
                        <h3 className={` inter_subtitle ${styles.accentText} ${styles.genre}`}>{ genre } - {edition} </h3>
                        <h2 className={` inter_price ${styles.titleText} ${styles.title} `}>{title}</h2>
                        <p className={` inter_body ${styles.mutedText} ${styles.platform}`}> {platform.map((plat, i) => ( <span key={i}><i className={plat.icon}></i> {plat.platform} { i === 0 ? "-": ""} </span>)  )} </p>
                    </div>
                    <div className={styles.price_box}>
                        <span className={` inter_price ${styles.titleText} ${styles.price}`}>{price} $</span>
                    </div>
                </div>
                <div className={styles.buttons}>        
                    {/* componente switch */}
                    <SwitchButton text={['Para mi', 'Regalo', 'vender']} value={['personal','gift', 'vendidos']} />
                    <div>
                        <button className={styles.like_btn}></button>
                        <button className={styles.delete_btn}></button>
                    </div>
                </div>
            </div>
        </article>
        </>
    )
}

export default HorizontalCard


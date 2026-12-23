import {useEffect, useState} from 'react'
import styles from './SwitchButton.module.css'
import classNames from 'classnames';

export default function SwitchButton ({text, value, icon }) {

    const [isActive, setisActive] = useState('personal')

    useEffect(() => {
        console.log(text, value)
    }, [])

    return (
        <>
            <div className={` inter_body ${styles.mutedText} ${styles.con}`}>
                {text.map((text, i) => (
                    <button key={i} value={isActive}  className={classNames(
                        'inter_body', styles.btn, {[styles.active] : isActive === value[i]})} 
                        onClick={() => setisActive(value[i]) } >  { icon && <i className={classNames(icon[i])}></i> } {text} </button>
                ))}
            </div>
        </>
    )
    
}
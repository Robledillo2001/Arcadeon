import styles from './Heading.module.css';
import classNames from "classnames"; 

const niveles ={
    1:"h1",
    2:"h2",
    3:"h3",
    4:"h4",
    5:"h5",
    6:"h6",
}

const estilos ={
    default:[styles.heading],
    muted:[styles.heading, styles.muted],
    primary:[styles.heading,styles.primary],
    accent: [styles.heading,styles.accent],
    sinMargen:[styles.heading, styles.sinMargen]
}

export default function Heading({children, level=1, view="deafult", className=""}){
    const Tag = niveles[level] ?? "h1";

    return(
        <Tag className={classNames(estilos[view],className)}>
            {children}
        </Tag>
    );
};
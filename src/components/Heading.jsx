import styles from '../styles/Heading.module.css';

function Heading({ children, level = 1, className = '' }) {
    const Tag =`h${level}`
    return ( 
         <Tag className={`${styles.heading} ${className}`}>
            {children}
        </Tag>
     );
}

export default Heading;
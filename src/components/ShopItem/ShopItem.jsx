import styles from './ShopItem.module.css'

export default function ShopItem({ name, price, color, img }) {
  return (
    <div className={styles['list-item']}>
      <img src={img} alt={name} />
      <span className={styles['list-name']}>{name}</span>
      <span className={styles['list-price']}>{price} $</span>
      <span className={styles['list-color']}>{color}</span>
    </div>
  )
}

import styles from './ShopItem.module.css'

export default function ShopItem({ name, price, color, img }) {
  return (
    <div className={style['list-item']}>
      <img src={img} alt={name} />
      <span className={style['list-name']}>{name}</span>
      <span className={style['list-price']}>{price} $</span>
      <span className={style['list-color']>{color}</span>
    </div>
  )
}

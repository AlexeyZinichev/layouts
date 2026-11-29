import styles from './ShopCard.module.css'

export default function ShopCard({ name, price, color, img }) {
  return (
    <div className= {"styles.card"}>
      <img src={img} alt={name} />
      <div className= {styles["card-body"]}>
        <h3>{name}</h3>
        <p>{price} $</p>
        <span>{color}</span>
      </div>
    </div>
  )
}

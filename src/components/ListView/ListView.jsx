import ShopItem from './ShopItem.jsx'
import styles from './ListView.module.css';

export default function ListView({ items }) {
  return (
    <div className={style['list-view']}>
      {items.map((product, index) => (
        <ShopItem key={index} {...product} />
      ))}
    </div>
  )
}

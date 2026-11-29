import styles from './IconSwitch.module.css';

export default function IconSwitch({ icon, onSwitch }) {
  return (
    <i className={`material-icons ${styles['icon-switch']}`} onClick={onSwitch}>
      {icon}
    </i>
  )
}

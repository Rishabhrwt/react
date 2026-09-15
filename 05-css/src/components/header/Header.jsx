import React from 'react'
import styles from './Header.module.css'

const header = () => {
  return (
    <div className={styles.header}>
      <h3>Rawat</h3>
      <button>Login</button>
    </div>
  )
}

export default header
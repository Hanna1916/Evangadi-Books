import { Component } from "react";
import styles from "./ProductCard.module.css";
export default class ProductCard extends Component {
  render() {
    // Destructuring props
    const { color, title, imgLink, price, description, author } = this.props;
    return (
      <>
        <div className={styles["product-card"]}>
          {/* <!-- product title --> */}
          <div className={`${styles["card-header"]} ${styles[color]}`}>
            <h2 className={styles["product-title"]}>{title}</h2>
          </div>

          {/* <!-- product image --> */}
          <div className={styles["product-image"]}>
            <img src={imgLink} alt={title} />
          </div>

          {/* <!-- product price and description --> */}
          <div className={styles["product-content"]}>
            <div className={styles["price-author"]}>
              <h3 className={styles["product-price"]}>{price}</h3>
              {author && <h3 className={styles["book-author"]}>{author}</h3>}
            </div>
            <p className={styles["product-description"]}>{description}</p>
          </div>

          {/* <!-- Add to cart --> */}
          <div className={styles["add-to-cart"]}>
            <button className={styles["btn"]} type="submit">
              Add to cart
            </button>
          </div>
        </div>
      </>
    );
  }
}

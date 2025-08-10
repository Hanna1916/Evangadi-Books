import { Component } from "react";
import styles from "./Products.module.css";
import ProductCard from "../ProductCard/ProductCard";
import { booksInfo } from "../../constants/data";

export default class Products extends Component {
  render() {
    return (
      <div className={styles["container"]}>
        {booksInfo?.map((item, index) => {
          const { color, title, imgLink, price, description, author } = item;
          return (
            <ProductCard
              key={index}
              color={color}
              title={title}
              imgLink={imgLink}
              price={price}
              description={description}
              author={author}
            />
          );
        })}
      </div>
    );
  }
}

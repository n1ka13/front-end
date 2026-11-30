function GoodsCard(props) {
  return (
    <article className="goods-card">
      <img src={props.photo} alt={props.title} />
      <h3>{props.title}</h3>
      <p className="price">${props.price.toFixed(2)}</p>
    </article>
  );
}

export default GoodsCard;

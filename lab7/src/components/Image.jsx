import { useState } from 'react';

const STEP = 50;
const MIN_WIDTH = 100;

function Image(props) {
  const [count, setCount] = useState(1);
  const [width, setWidth] = useState(props.width);

  const images = [];
  for (let i = 0; i < count; i++) {
    images.push(
      <a key={i} href={props.link} target="_blank" rel="noopener noreferrer">
        <img src={props.src} alt={props.alt} width={width} />
      </a>
    );
  }

  return (
    <div>
      <div className="images">{images}</div>
      <div className="buttons">
        <button type="button" onClick={() => setCount(count + 1)}>Додати</button>
        <button type="button" onClick={() => setWidth(width + STEP)}>Збільшити</button>
        <button type="button" onClick={() => setWidth(Math.max(width - STEP, MIN_WIDTH))}>Зменшити</button>
        <button type="button" onClick={() => setCount(Math.max(count - 1, 0))}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;

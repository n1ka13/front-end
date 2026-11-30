import Header from './components/Header.jsx';
import Content from './components/Content.jsx';
import Image from './components/Image.jsx';
import GoodsCard from './components/GoodsCard.jsx';
import goods from './goods.js';
import bogliasco from './assets/bogliasco.jpg';

function App() {
  return (
    <>
      <section className="task">
        <h1 className="task-title">Завдання 1</h1>
        <Header name="Дунаєва Вероніка Вадимівна" />
        <Content />
        <Image
          src={bogliasco}
          alt="Вид на Больяско, Італія"
          link="https://www.comune.bogliasco.ge.it/"
          width={399}
        />
      </section>

      <section className="task">
        <h1 className="task-title">Завдання 2. Галерея товарів</h1>
        <div className="gallery">
          {goods.map((item) => (
            <GoodsCard key={item.id} photo={item.photo} title={item.title} price={item.price} />
          ))}
        </div>
      </section>
    </>
  );
}

export default App;

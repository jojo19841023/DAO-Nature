import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const elements = [
  { id: 'water', name: '水 · WATER', product: '珍珠与柔软流动', image: '/assets/water.png' },
  { id: 'wood', name: '木 · WOOD', product: '沉香与生长感', image: '/assets/wood.png' },
  { id: 'fire', name: '火 · FIRE', product: '琥珀与表达力', image: '/assets/fire.png' },
  { id: 'earth', name: '土 · EARTH', product: '玛瑙与安定感', image: '/assets/earth.png' },
  { id: 'metal', name: '金 · METAL', product: '金银与边界感', image: '/assets/metal.png' },
];

const FiveElements = () => {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="THE FIVE ELEMENTS"
          title="自然能量，身体觉知"
          description="每种元素都对应一种女性状态。你不是被定义，而是被邀请重新觉察自己此刻需要什么。"
          align="center"
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {elements.map((element) => (
            <Link key={element.id} to={`/shop?element=${element.id}`} className="group block">
              <div className="aspect-[3/4] overflow-hidden rounded-sm bg-brand-linen">
                <img
                  src={element.image}
                  alt={element.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="mt-5 text-center">
                <h3 className="eyebrow text-brand-wood">{element.name}</h3>
                <p className="mt-2 text-sm text-brand-wood/60">{element.product}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FiveElements;

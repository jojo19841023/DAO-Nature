import React from 'react';
import { motion } from 'framer-motion';

const products = [
  { id: 1, name: '日光珍珠耳钉', category: 'WATER', price: '¥ 1,280', image: '/assets/water.png' },
  { id: 2, name: '热带海风珍珠项链', category: 'WATER', price: '¥ 3,600', image: '/assets/water.png' },
  { id: 3, name: '安定红玛瑙手串', category: 'EARTH', price: '¥ 880', image: '/assets/earth.png' },
  { id: 4, name: '沉香呼吸手串', category: 'WOOD', price: '¥ 2,200', image: '/assets/wood.png' },
  { id: 5, name: '小翡翠金链吊坠', category: 'EARTH / METAL', price: '¥ 4,500', image: '/assets/earth.png' },
  { id: 6, name: '琥珀阳光项链', category: 'FIRE', price: '¥ 2,800', image: '/assets/fire.png' },
];

const FeaturedProducts = () => {
  return (
    <section className="py-32 px-6 bg-brand-linen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-sm tracking-[0.4em] text-brand-sage mb-4">SELECTED OBJECTS</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-wood italic">精选能量器物</h3>
          </div>
          <button className="mt-8 md:mt-0 text-sm tracking-widest text-brand-wood border-b border-brand-wood/30 pb-2 hover:border-brand-wood transition-colors">
            VIEW ALL COLLECTIONS
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden mb-8 bg-brand-pearl rounded-sm">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-6 right-6 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="px-6 py-2 bg-brand-wood text-brand-pearl text-xs tracking-widest rounded-sm">
                    ADD TO BAG
                  </button>
                </div>
              </div>
              <div>
                <span className="text-[10px] tracking-[0.3em] text-brand-sage mb-2 block">{product.category}</span>
                <h4 className="text-xl font-light text-brand-wood mb-2">{product.name}</h4>
                <p className="text-brand-wood/60 font-light italic">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

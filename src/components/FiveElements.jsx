import React from 'react';
import { motion } from 'framer-motion';

const elements = [
  { id: 'water', name: '水 · WATER', product: '珍珠 PEARL', image: '/assets/water.png', color: 'bg-[#E5E9EC]' },
  { id: 'wood', name: '木 · WOOD', product: '沉香 AGARWOOD', image: '/assets/wood.png', color: 'bg-[#E2E1DD]' },
  { id: 'fire', name: '火 · FIRE', product: '琥珀 / 朱砂 AMBER', image: '/assets/fire.png', color: 'bg-[#EEE6DC]' },
  { id: 'earth', name: '土 · EARTH', product: '翡翠 / 玛瑙 AGATE', image: '/assets/earth.png', color: 'bg-[#E8E7E3]' },
  { id: 'metal', name: '金 · METAL', product: '金银 GOLD & SILVER', image: '/assets/metal.png', color: 'bg-[#F2F1EF]' },
];

const FiveElements = () => {
  return (
    <section className="py-32 px-6 bg-brand-pearl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm tracking-[0.4em] text-brand-sage mb-4">THE FIVE ELEMENTS</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-brand-wood italic">自然能量，身体觉知</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {elements.map((el, index) => (
            <motion.div
              key={el.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6 rounded-sm">
                <img 
                  src={el.image} 
                  alt={el.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-wood/0 group-hover:bg-brand-wood/10 transition-colors duration-500"></div>
              </div>
              <div className="text-center">
                <h4 className="text-xs tracking-[0.3em] font-medium text-brand-wood mb-2">{el.name}</h4>
                <p className="text-sm text-brand-wood/50 font-light italic">{el.product}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FiveElements;

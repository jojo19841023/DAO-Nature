import React from 'react';
import { motion } from 'framer-motion';

const ProductDetail = () => {
  // Mock data for the requested example
  const product = {
    name: '安定红玛瑙手串',
    elements: '土 / 火',
    state: '安定、温暖、恢复生命力',
    material: '天然南红玛瑙，手工打磨，色泽温润如玉。',
    scenario: '日常佩戴、写作、旅行、情绪不稳时',
    pairing: '棉麻白衬衫、亚麻长裙、银饰',
    emotion: '“像午后温暖的泥土，在手腕间缓缓流动，给予你沉静的底气。”',
    price: '¥ 880',
    image: '/assets/earth.png'
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-pearl">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row gap-16">
        {/* Left: Product Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-3/5"
        >
          <div className="sticky top-32 space-y-8">
            <div className="aspect-[4/5] bg-brand-linen rounded-sm overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-brand-linen rounded-sm"></div>
              <div className="aspect-square bg-brand-linen rounded-sm"></div>
            </div>
          </div>
        </motion.div>

        {/* Right: Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-2/5 space-y-12"
        >
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] tracking-[0.4em] text-brand-sage uppercase">ENERGY OBJECT</span>
                <h1 className="text-4xl font-serif text-brand-wood mt-2">{product.name}</h1>
              </div>
            </div>
            <p className="text-2xl text-brand-wood/80 font-light italic">{product.price}</p>
          </div>

          <div className="space-y-8 py-8 border-y border-brand-sand">
            <div className="grid grid-cols-2 gap-y-8">
              <div>
                <h4 className="text-[10px] tracking-[0.2em] text-brand-sage mb-2">五行能量</h4>
                <p className="text-brand-wood font-medium">{product.elements}</p>
              </div>
              <div>
                <h4 className="text-[10px] tracking-[0.2em] text-brand-sage mb-2">女性状态</h4>
                <p className="text-brand-wood font-medium">{product.state}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.2em] text-brand-sage">情绪文字</h4>
              <p className="text-brand-wood text-lg italic leading-relaxed">{product.emotion}</p>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-3">
              <h4 className="text-[10px] tracking-[0.2em] text-brand-sage uppercase">材质说明</h4>
              <p className="text-brand-wood/80 font-light leading-relaxed">{product.material}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] tracking-[0.2em] text-brand-sage uppercase">适合场景</h4>
              <p className="text-brand-wood/80 font-light leading-relaxed">{product.scenario}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] tracking-[0.2em] text-brand-sage uppercase">搭配建议</h4>
              <p className="text-brand-wood/80 font-light leading-relaxed">{product.pairing}</p>
            </div>
          </div>

          <div className="pt-8 space-y-4">
            <button className="w-full py-5 bg-brand-wood text-brand-pearl tracking-[0.2em] font-medium hover:bg-brand-wood/90 transition-all rounded-sm shadow-lg">
              加入购物车 · ADD TO BAG
            </button>
            <p className="text-center text-[10px] text-brand-wood/40 tracking-widest">
              FREE SHIPPING ON ORDERS OVER ¥2,000
            </p>
          </div>
        </motion.div>
      </div>

      {/* Recommended Section */}
      <section className="py-32 px-6 border-t border-brand-sand">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-2xl font-serif text-brand-wood italic mb-12">能量搭配推荐</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map(idx => (
              <div key={idx} className="group cursor-pointer">
                <div className="aspect-square bg-brand-linen rounded-sm overflow-hidden mb-4">
                  <img src="/assets/water.png" alt="Rec" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h5 className="text-sm font-light text-brand-wood">日光珍珠耳钉</h5>
                <p className="text-xs text-brand-wood/40 italic">¥ 1,280</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;

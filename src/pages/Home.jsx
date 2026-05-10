import React from 'react';
import Hero from '../components/Hero';
import FiveElements from '../components/FiveElements';
import FeaturedProducts from '../components/FeaturedProducts';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="bg-brand-pearl">
      {/* 1. HOME 首页 首屏 */}
      <Hero />

      {/* 2. 第二屏: 品牌宣言 */}
      <section className="py-40 px-6 bg-brand-pearl">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] tracking-[0.5em] text-brand-sage uppercase mb-8 block">Our Belief</span>
            <blockquote className="text-3xl md:text-5xl font-serif text-brand-wood leading-relaxed italic">
              “我们相信，饰品不是装饰，<br className="hidden md:block" /> 而是女性日常能量的器物。”
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* 3. 第三屏: 五行能量入口 */}
      <FiveElements />

      {/* 4. 第四屏: 精选产品展示 */}
      <FeaturedProducts />

      {/* 5. 第五屏: Mother & Daughter 母女守护系列 */}
      <section className="relative py-40 px-6 bg-[#E2DFD9] overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <img src="/assets/metal.png" alt="Mother & Daughter" className="w-full aspect-[4/5] object-cover rounded-sm shadow-2xl" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 space-y-8"
          >
            <h2 className="text-sm tracking-[0.4em] text-brand-sage">MOTHER & DAUGHTER</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-brand-wood italic">母女守护系列</h3>
            <p className="text-lg text-brand-wood/70 font-light leading-relaxed max-w-md">
              送给女儿的成长守护。玛瑙的坚定，银饰的纯净，珍珠的温润，小翡翠的灵气。每一个器物，都是一份跨越时间的爱与祈愿。
            </p>
            <button className="btn-outline mt-8">DISCOVER THE COLLECTION</button>
          </motion.div>
        </div>
      </section>

      {/* 6. 第六屏: DAO Journal 内容文章入口 */}
      <section className="py-40 px-6 bg-brand-pearl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm tracking-[0.4em] text-brand-sage mb-4">DAO JOURNAL</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-brand-wood italic">品牌杂志</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { title: '为什么40岁后开始喜欢珍珠', category: 'THOUGHTS', date: 'MAY 2026' },
              { title: '热带生活如何改变了我的审美', category: 'LIFESTYLE', date: 'APR 2026' },
              { title: '棉麻与身体的呼吸感', category: 'MATERIALS', date: 'MAR 2026' },
            ].map((article, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative aspect-video overflow-hidden mb-8 rounded-sm bg-brand-linen">
                  <div className="absolute inset-0 bg-brand-wood/5 group-hover:bg-brand-wood/10 transition-colors"></div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] tracking-widest text-brand-sage font-medium">
                    <span>{article.category}</span>
                    <span>{article.date}</span>
                  </div>
                  <h4 className="text-xl font-light text-brand-wood group-hover:text-brand-sage transition-colors">{article.title}</h4>
                  <div className="w-8 h-[1px] bg-brand-wood/30 group-hover:w-full transition-all duration-700"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 第七屏: 品牌故事和 Newsletter */}
      <section className="py-40 px-6 bg-brand-wood text-brand-pearl">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-4xl md:text-6xl font-serif italic">始于自然，归于内心</h2>
          <p className="text-lg font-light leading-relaxed opacity-80">
            从法国的时尚媒体，到东南亚的热带阳光。DAO 是一个关于回归的过程。我们寻找那些温润的材质，赋予它们日常流动的能量，陪伴每一位女性在慢生活里找到安定的力量。
          </p>
          <div className="pt-12 border-t border-brand-pearl/20">
            <h4 className="text-xs tracking-[0.3em] uppercase mb-8 opacity-60">Join Our Circle</h4>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="flex-grow bg-transparent border-b border-brand-pearl/30 py-3 text-sm tracking-widest focus:outline-none focus:border-brand-pearl transition-colors"
              />
              <button className="text-sm tracking-[0.2em] font-medium hover:text-brand-sage transition-colors">SUBSCRIBE</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

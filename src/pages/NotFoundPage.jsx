import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <p className="eyebrow mb-4">404</p>
      <h1 className="text-5xl font-serif italic text-brand-wood">这页暂时还没有被写进 DAO 的世界里。</h1>
      <p className="mt-6 text-base leading-8 text-brand-wood/65">
        你可以先回到首页，或者直接进入商城与品牌杂志。
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <Link to="/" className="btn-primary">回首页</Link>
        <Link to="/shop" className="btn-outline">去商城</Link>
      </div>
    </div>
  );
};

export default NotFoundPage;

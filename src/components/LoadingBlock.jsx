const LoadingBlock = ({ title = '正在准备内容...' }) => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-24">
      <div className="animate-pulse rounded-sm border border-brand-sand bg-brand-linen/60 p-10">
        <p className="eyebrow mb-4">DAO NATURE</p>
        <h2 className="text-3xl font-serif text-brand-wood">{title}</h2>
      </div>
    </div>
  );
};

export default LoadingBlock;

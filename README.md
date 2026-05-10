# DAO Nature

`DAO · 她的自然之道` 是一个面向现代女性的品牌型电商站点，围绕自然能量器物、母女守护系列与慢生活内容展开。

这个版本已经从静态品牌原型升级为完整闭环的全栈项目：

- 前端：`React + Vite + Tailwind + React Router`
- 后端：`Express`
- 数据层：项目内 `data/*.json` 持久化
- 已打通链路：品牌首页、商品列表、商品详情、内容页、购物车、结账、订单写入、Newsletter 留资

## 目录

- `src/`：前端页面、组件、购物车上下文、API 调用
- `server/index.js`：后端接口与生产静态托管
- `data/`：商品、文章、页面、订单、订阅用户数据
- `public/assets/`：品牌视觉素材
- `BRAND_VISION.md`：品牌全局观与视觉指导文档

## 本地运行

1. 安装依赖

```bash
npm ci
```

2. 开发模式

```bash
npm run dev
```

这会同时启动：

- 前端开发服务器：`http://localhost:5173`
- 后端 API：`http://localhost:3000`

3. 生产构建

```bash
npm run build
npm run start
```

生产模式下由 `Express` 直接托管 `dist/`。

## 主要接口

- `GET /api/site`
- `GET /api/collections`
- `GET /api/products`
- `GET /api/products/:slug`
- `GET /api/articles`
- `GET /api/articles/:slug`
- `GET /api/pages/:slug`
- `POST /api/newsletter`
- `POST /api/orders`
- `GET /api/orders/:orderNumber`

## 当前闭环状态

- 商品与内容数据来自本地数据源
- 用户可浏览商品并加入购物袋
- 结账页可提交真实订单到后端
- 订单会写入 `data/orders.json`
- Newsletter 表单会写入 `data/subscribers.json`

## 商业与交接文档

- `docs/01-core-commerce-pages.md`
- `docs/02-overseas-business-plan.md`
- `docs/03-overseas-channel-matrix.md`
- `docs/04-meta-growth-engine.md`
- `docs/05-manus-handoff.md`

## 下一步建议

- 接入真实支付
- 增加后台管理与库存管理
- 接入邮件通知与 CRM
- 把 JSON 数据层升级到数据库
- 增加登录、会员、优惠码与物流跟踪

import cors from 'cors';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const distDir = path.join(rootDir, 'dist');

const app = express();
const port = Number(globalThis.process.env.PORT || 3000);

app.use(cors());
app.use(express.json());

const dataFiles = {
  collections: 'collections.json',
  orders: 'orders.json',
  pages: 'pages.json',
  products: 'products.json',
  site: 'site.json',
  subscribers: 'subscribers.json',
  articles: 'articles.json',
};

async function ensureDataDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

async function readData(key) {
  const filePath = path.join(dataDir, dataFiles[key]);
  const raw = await fs.readFile(filePath, 'utf8');
  return JSON.parse(raw);
}

async function writeData(key, value) {
  const filePath = path.join(dataDir, dataFiles[key]);
  await fs.writeFile(filePath, JSON.stringify(value, null, 2));
}

function normalizeString(value) {
  return String(value || '').trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function makeOrderNumber() {
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `DAO-${stamp}-${random}`;
}

function summarizeProduct(product) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    element: product.element,
    category: product.category,
    collection: product.collection,
    price: product.price,
    currency: product.currency,
    coverImage: product.coverImage,
    thumbnailImage: product.thumbnailImage,
    shortDescription: product.shortDescription,
    featured: product.featured,
    badges: product.badges,
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'dao-nature-api', timestamp: new Date().toISOString() });
});

app.get('/api/site', async (_req, res, next) => {
  try {
    res.json(await readData('site'));
  } catch (error) {
    next(error);
  }
});

app.get('/api/collections', async (_req, res, next) => {
  try {
    res.json(await readData('collections'));
  } catch (error) {
    next(error);
  }
});

app.get('/api/products', async (req, res, next) => {
  try {
    let products = await readData('products');
    const { element, collection, featured, q, limit } = req.query;

    if (element) {
      const current = normalizeString(element).toLowerCase();
      products = products.filter((product) => product.elementSlug === current);
    }

    if (collection) {
      const current = normalizeString(collection).toLowerCase();
      products = products.filter((product) => product.collection === current);
    }

    if (featured === 'true') {
      products = products.filter((product) => product.featured);
    }

    if (q) {
      const query = normalizeString(q).toLowerCase();
      products = products.filter((product) =>
        [
          product.name,
          product.subtitle,
          product.shortDescription,
          product.element,
          product.material,
          ...(product.tags || []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(query)
      );
    }

    const max = limit ? Number(limit) : null;
    const payload = max ? products.slice(0, max) : products;
    res.json(payload.map(summarizeProduct));
  } catch (error) {
    next(error);
  }
});

app.get('/api/products/:slug', async (req, res, next) => {
  try {
    const products = await readData('products');
    const product = products.find((item) => item.slug === req.params.slug);

    if (!product) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

app.get('/api/articles', async (req, res, next) => {
  try {
    let articles = await readData('articles');
    const { category, limit } = req.query;

    if (category) {
      const current = normalizeString(category).toLowerCase();
      articles = articles.filter((article) => article.categorySlug === current);
    }

    const max = limit ? Number(limit) : null;
    res.json(max ? articles.slice(0, max) : articles);
  } catch (error) {
    next(error);
  }
});

app.get('/api/articles/:slug', async (req, res, next) => {
  try {
    const articles = await readData('articles');
    const article = articles.find((item) => item.slug === req.params.slug);

    if (!article) {
      res.status(404).json({ message: 'Article not found.' });
      return;
    }

    res.json(article);
  } catch (error) {
    next(error);
  }
});

app.get('/api/pages/:slug', async (req, res, next) => {
  try {
    const pages = await readData('pages');
    const page = pages.find((item) => item.slug === req.params.slug);

    if (!page) {
      res.status(404).json({ message: 'Page not found.' });
      return;
    }

    res.json(page);
  } catch (error) {
    next(error);
  }
});

app.post('/api/newsletter', async (req, res, next) => {
  try {
    const email = normalizeString(req.body?.email).toLowerCase();
    const firstName = normalizeString(req.body?.firstName);

    if (!isValidEmail(email)) {
      res.status(400).json({ message: '请输入有效邮箱地址。' });
      return;
    }

    const subscribers = await readData('subscribers');
    const exists = subscribers.find((item) => item.email === email);

    if (exists) {
      res.status(200).json({ message: '这个邮箱已经加入 DAO Circle。', alreadySubscribed: true });
      return;
    }

    subscribers.unshift({
      email,
      firstName,
      createdAt: new Date().toISOString(),
      source: 'website',
    });

    await writeData('subscribers', subscribers);
    res.status(201).json({ message: '欢迎加入 DAO Circle。' });
  } catch (error) {
    next(error);
  }
});

app.post('/api/orders', async (req, res, next) => {
  try {
    const { customer, items, notes } = req.body || {};

    if (!customer || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ message: '订单信息不完整。' });
      return;
    }

    const fullName = normalizeString(customer.fullName);
    const email = normalizeString(customer.email).toLowerCase();
    const phone = normalizeString(customer.phone);
    const country = normalizeString(customer.country);
    const city = normalizeString(customer.city);
    const addressLine1 = normalizeString(customer.addressLine1);

    if (!fullName || !isValidEmail(email) || !phone || !country || !city || !addressLine1) {
      res.status(400).json({ message: '请完整填写收货信息。' });
      return;
    }

    const products = await readData('products');
    const catalog = new Map(products.map((product) => [product.slug, product]));
    const lineItems = [];

    for (const item of items) {
      const slug = normalizeString(item.slug);
      const quantity = Number(item.quantity);
      const product = catalog.get(slug);

      if (!product || !Number.isInteger(quantity) || quantity < 1) {
        res.status(400).json({ message: '订单中有无效商品。' });
        return;
      }

      lineItems.push({
        slug: product.slug,
        name: product.name,
        quantity,
        unitPrice: product.price,
        coverImage: product.coverImage,
        subtotal: product.price * quantity,
      });
    }

    const subtotal = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
    const shippingFee = subtotal >= 2000 ? 0 : 120;
    const total = subtotal + shippingFee;
    const orderNumber = makeOrderNumber();
    const order = {
      orderNumber,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      customer: {
        fullName,
        email,
        phone,
        country,
        city,
        addressLine1,
        addressLine2: normalizeString(customer.addressLine2),
        postalCode: normalizeString(customer.postalCode),
      },
      notes: normalizeString(notes),
      items: lineItems,
      subtotal,
      shippingFee,
      total,
      currency: 'CNY',
    };

    const orders = await readData('orders');
    orders.unshift(order);
    await writeData('orders', orders);

    res.status(201).json({
      message: '订单已创建。',
      orderNumber,
      total,
      shippingFee,
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/orders/:orderNumber', async (req, res, next) => {
  try {
    const orders = await readData('orders');
    const order = orders.find((item) => item.orderNumber === req.params.orderNumber);

    if (!order) {
      res.status(404).json({ message: 'Order not found.' });
      return;
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
});

app.use('/assets', express.static(path.join(rootDir, 'public/assets')));
app.use(express.static(distDir));

app.get(/^(?!\/api).*/, async (_req, res, next) => {
  try {
    const indexPath = path.join(distDir, 'index.html');
    await fs.access(indexPath);
    res.sendFile(indexPath);
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res) => {
  console.error(error);
  res.status(500).json({ message: '服务器暂时开小差了，请稍后再试。' });
});

ensureDataDir()
  .then(() => {
    app.listen(port, () => {
      console.log(`DAO Nature server listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server', error);
    globalThis.process.exit(1);
  });

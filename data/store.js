import { products as localProducts } from './products.js';
import { STOCK_URL } from '../api/stockUrls.js';
import { sendRequest } from '../api/ajax.js';

let items = [];
const localById = new Map(localProducts.map(p => [p.id, p]));

function normalize(product) {
  const local = localById.get(Number(product.id)) || {};
  const title = product.title || product.name || local.title || 'Товар';
  return {
    ...local,
    ...product,
    id: Number(product.id),
    price: Number(product.price),
    title,
    name: product.name || title,
    image: local.image || product.image || 'images/product-1.svg',
    sizes: Array.isArray(product.sizes) ? product.sizes : (local.sizes || []),
    description: product.description || local.description || '',
    material: product.material || local.material || '',
    tag: product.tag ?? local.tag ?? ''
  };
}

export const store = {
  async load(category = '') {
    const url = category && category !== 'Все'
      ? `${STOCK_URL}?category=${encodeURIComponent(category)}`
      : STOCK_URL;
    const data = await sendRequest('GET', url);
    items = data.map(normalize);
    return items;
  },
  async loadOne(id) {
    const item = normalize(await sendRequest('GET', `${STOCK_URL}/${id}`));
    items = [...items.filter(p => p.id !== item.id), item];
    return item;
  },
  getAll: () => items,
  getById: id => items.find(p => p.id === Number(id)),
  async remove(id) {
    await sendRequest('DELETE', `${STOCK_URL}/${id}`);
    items = items.filter(p => p.id !== Number(id));
  }
};

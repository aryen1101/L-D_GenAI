import { tool } from 'langchain';
import { z } from 'zod';

const products = [
  { id: 1, name: 'Lenovo IdeaPad', category: 'laptop', price: 45000, stock: 8, ram: '8GB' },
  { id: 2, name: 'ASUS Vivobook', category: 'laptop', price: 55000, stock: 5, ram: '16GB' },
  { id: 3, name: 'MacBook Air', category: 'laptop', price: 90000, stock: 3, ram: '16GB' },
  { id: 4, name: 'Dell Inspiron', category: 'laptop', price: 60000, stock: 0, ram: '16GB' },
  { id: 5, name: 'Logitech Mouse', category: 'accessories', price: 1500, stock: 20 },
  { id: 6, name: 'Mechanical Keyboard', category: 'accessories', price: 3500, stock: 12 },
];

const normalize = (text) => text.trim().toLowerCase().replace(/\s+/g, ' ');
const findProduct = (name) => products.find((product) => normalize(product.name) === normalize(name));
const productSchema = z.object({ productName: z.string().trim().min(1).describe('Full product name in the store catalogue') });
const notFound = 'Product not found in the store catalogue.';

const searchProduct = tool(({ productName }) => {
  const product = findProduct(productName);
  console.log(`search_product: ${product?.name ?? 'not found'}`);
  return product ?? { message: notFound };
}, {
  name: 'search_product',
  description: 'Look up a named product and its store price, specifications, and stock. Store prices are in INR.',
  schema: productSchema,
});

const filterProducts = tool(({ category, maxPrice, minRamGB }) => {
  const name = normalize(category);
  const matches = products.filter((product) => (
    product.category === name &&
    (maxPrice === undefined || product.price <= maxPrice) &&
    (minRamGB === undefined || (product.ram && Number.parseInt(product.ram, 10) >= minRamGB))
  ));
  console.log(`filter_products: ${matches.length} match(es)`);
  return { products: matches };
}, {
  name: 'filter_products',
  description: 'List store products by category: laptop or accessories. Optional inclusive INR price limit and minimum RAM in GB. Includes out-of-stock matches.',
  schema: z.object({
    category: z.string().trim().min(1),
    maxPrice: z.number().finite().nonnegative().optional(),
    minRamGB: z.number().int().positive().optional(),
  }),
});

const checkStock = tool(({ productName }) => {
  const product = findProduct(productName);
  console.log(`check_stock: ${product?.name ?? 'not found'}`);
  return product ? { name: product.name, stock: product.stock, available: product.stock > 0 } : { message: notFound };
}, {
  name: 'check_stock',
  description: 'Check store availability and stock count for a named product.',
  schema: productSchema,
});

export const catalogTools = [searchProduct, filterProducts, checkStock];

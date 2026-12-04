const API_URL = 'https://dummyjson.com/products?limit=0';

export async function getProducts(signal) {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error('პროდუქტების ჩატვირთვა ვერ მოხერხდა. სცადე მოგვიანებით.');
  }

  const data = await response.json();
  const fashionCategories = [
    'mens-shirts', 'mens-shoes', 'mens-watches',
    'womens-dresses', 'tops', 'womens-shoes',
    'womens-bags', 'womens-jewellery', 'sunglasses'
  ];

  return data.products.filter((product) => fashionCategories.includes(product.category));
}

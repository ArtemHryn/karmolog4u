import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const Products = async () => {
  await redirect("/products/meditations");
};

export default Products;

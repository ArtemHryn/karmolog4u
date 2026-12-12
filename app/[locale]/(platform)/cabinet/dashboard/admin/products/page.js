import { localizedRedirect as redirect } from '@/i18n/serverNavigation';

const ProductsPage = async () => {
  await redirect('/cabinet/dashboard/admin/products/meditations');
};

export default ProductsPage;

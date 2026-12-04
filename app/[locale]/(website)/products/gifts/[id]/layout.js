export async function generateMetadata({ params }) {
  const { locale, id } = await params;
  const productId = encodeURIComponent(id);
  const route = `/products/gifts/${productId}`;

  return {
    alternates: {
      canonical: `/${locale}${route}`,
      languages: {
        'uk-UA': `/uk${route}`,
        'ru-RU': `/ru${route}`,
        'x-default': `/uk${route}`,
      },
    },
  };
}

const GiftsLayout = ({ children }) => {
  return <>{children}</>;
};

export default GiftsLayout;

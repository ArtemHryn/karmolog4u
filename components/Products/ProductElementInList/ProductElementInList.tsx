import { useState } from 'react';
import Cover from './Cover/Cover';
import Info from './Info/Info';
import { ProductCardProps } from '@/types/products';
import ModalBuyForm from '@/components/Products/ModalBuyForm/ModalBuyForm';
import BuyGiftModalForm from '@/components/Products/BuyGiftModalForm/BuyGiftModalForm';

import SimpleModalContainer from '@/components/Common/SimpleModalContainer/SimpleModalContainer';

interface ProductElementInListProps {
  card: ProductCardProps;
  gift?: boolean;
}

const ProductElementInList = ({ card, gift = false }: ProductElementInListProps) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Cover card={card} gift={gift} />
      <Info card={card} setShowModal={setShowModal} />
      {showModal && (
        <SimpleModalContainer setShowModal={setShowModal}>
          {gift ? <BuyGiftModalForm gift={card} /> : <ModalBuyForm card={card} />}
        </SimpleModalContainer>
      )}
    </>
  );
};

export default ProductElementInList;

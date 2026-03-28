import { Bank_Icon_Styles } from '@/styles/components_styles/ui_styles/Bank_Icon_Styles';
import { get_banks_label_type } from '@/types/components_types/ui_types';
import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { Bank_Loader_Icon } from './Bank_Icon_Loader';
import Select_Item from './Select_Item';

export default function Get_Banks_Label({
  setShowModal,
  isLoading,
  bank,
}: get_banks_label_type) {
  if (isLoading) {
    return (
      <Skeleton
        show={true}
        height={60}
        width={'100%'}
        colorMode="light"
        radius={'round'}
      />
    );
  }

  return (
    <Select_Item
      Icon={
        <Bank_Loader_Icon
          intialValue={bank?.name}
          image={bank?.logoImage}
          flagIcon={Bank_Icon_Styles.contentDetailsImage}
        />
      }
      image_type={true}
      setShowModal={setShowModal}
      value={bank?.name ? bank?.name : 'Select Bank'}
    />
  );
}

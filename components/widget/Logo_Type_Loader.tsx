import React, { Fragment } from 'react';
import { Bank_Loader_Icon } from '../ui/labels/Bank_Icon_Loader';
import { Power_Loader_Icons } from '../ui/Power_Icon_Loader';
import { Tv_Icon_Loader } from '../ui/TvIconLoader';
import { Verify_Bold_Icon } from './Verify_Bold_Icon';

interface logo_type_loader_type {
  type?: string;
  name?: string;
  logoImage?: string;
  bold_image?: string;
  serviceCategrory?: string;
  serviceID?: string;
  styles?: any;
}

const Logo_Type_Loader = ({
  type,
  bold_image,
  name,
  logoImage,
  serviceCategrory,
  serviceID,
  styles,
}: logo_type_loader_type) => {
  console.log(type, 'type__type');
  return (
    <Fragment>
      {type === 'bill' ? (
        serviceCategrory === 'tv-subscription' ? (
          <Tv_Icon_Loader intialValue={serviceID} flagIcon={styles} />
        ) : (
          <Power_Loader_Icons
            intialValue={`${serviceID
              ?.split('-')[0]
              .toLowerCase()} electricity`}
            flagIcon={styles}
          />
        )
      ) : type === 'bold' ? (
        <Verify_Bold_Icon image={bold_image} styles={styles} />
      ) : (
        <Bank_Loader_Icon
          intialValue={name || 'ALAT by WEMA'}
          image={logoImage}
          flagIcon={styles}
        />
      )}
    </Fragment>
  );
};

export default Logo_Type_Loader;

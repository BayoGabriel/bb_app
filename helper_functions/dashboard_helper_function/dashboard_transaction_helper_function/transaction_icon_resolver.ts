import CONSTANT from '@/constants/contants';

export type IconResult =
  | { type: 'image'; image: any; label?: string }
  | { type: 'bank'; label?: any }
  | { type: 'network'; label?: string }
  | { type: 'tv'; label?: string }
  | { type: 'power'; label?: string }
  | { type: 'cashback' };

export const resolveTransactionIcon = (item: any): IconResult => {
  const category = item?.category;

  switch (category) {
    case 'transfer':
      return resolveTransferIcon(item);

    case 'funding':
      return resolveFundingIcon(item);

    case 'bill':
      return resolveBillIcon(item);

    case 'cashback':
    case 'fx':
    default:
      return { type: 'cashback' };
  }
};

// ---------------- Transfer ----------------

function resolveTransferIcon(item: any): IconResult {
  if (item?.isBold) {
    const photo = item?.receiverMetaData?.profilePhotoExt;
    return photo
      ? {
          type: 'image',
          label: 'image',
          image: `${CONSTANT.AMAZON_BUCKET}${photo}`,
        }
      : { type: 'image', label: 'default', image: 'default' };
  }

  return {
    type: 'bank',
    label: item?.receiverMetaData?.bankName,
  };
}

// ---------------- Funding ----------------

function resolveFundingIcon(item: any): IconResult {
  if (item?.isBold) {
    const photo = item?.sourceMetaData?.profilePhotoExt;
    return photo
      ? {
          type: 'image',
          label: 'image',
          image: `${CONSTANT.AMAZON_BUCKET}${photo}`,
        }
      : { type: 'image', label: 'default', image: 'default' };
  }

  return {
    type: 'bank',
    label: item?.sourceMetaData?.bank_name,
  };
}

// ---------------- Bill ----------------

function resolveBillIcon(item: any): IconResult {
  const billType = item?.billData?.billType ?? '';
  const serviceId = item?.billData?.serviceID ?? '';
  const baseId = serviceId.split('-')[0];

  if (billType.includes('data')) {
    return { type: 'network', label: baseId };
  }

  if (
    ['mtn', 'airtime', 'glo', 'etisalat', 'foreign-airtime'].includes(billType)
  ) {
    return { type: 'network', label: serviceId };
  }

  if (
    ['dstv', 'gotv', 'startimes', 'showmax', 'tv-subscription'].includes(
      billType
    )
  ) {
    return { type: 'tv', label: serviceId };
  }

  return { type: 'power', label: `${baseId} electricity` };
}

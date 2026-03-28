type TransactionItem = Record<string, any>;

// ------------------------
// Utility Helpers
// ------------------------

const toLower = (v?: string) => v?.toLowerCase() ?? '';
const toUpper = (v?: string) => v?.toUpperCase() ?? '';

const DATA_CATEGORIES = new Set([
  'data',
  'mtn-data',
  'mtn-data-data',
  'airtel-data',
  'airtel-data-data',
  'glo-data',
  'glo-data-data',
  'etisalat-data',
  'etisalat-data-data',
  'smile-data',
  'smile-data-data',
  'spectranet-data',
  'spectranet-data-data',
]);

const AIRTIME_CATEGORIES = new Set([
  'mtn',
  'airtel',
  'glo',
  'etisalat',
  'foreign-airtime',
]);

const TV_CATEGORIES = new Set([
  'tv-subscription',
  'dstv',
  'gotv',
  'startimes',
  'showmax',
]);

// ------------------------
// Bill Payment Handler
// ------------------------

function resolveBillTitle(item: TransactionItem): string {
  const category = toLower(item?.billData?.billType);
  const serviceId = item?.billData?.billType ?? '';
  const baseId = serviceId.split('-')[0];

  if (category === 'airtime') {
    return `${toUpper(serviceId)} ${toUpper(category)}`;
  }

  if (DATA_CATEGORIES.has(category)) {
    return serviceId.includes('data')
      ? toUpper(serviceId)
      : `${toUpper(serviceId)}-DATA`;
  }

  if (AIRTIME_CATEGORIES.has(category)) {
    return `${toUpper(serviceId)} AIRTIME`;
  }

  if (TV_CATEGORIES.has(category)) {
    return `${toUpper(serviceId)} CABLE TV`;
  }

  // Electricity or Others
  return `${toUpper(baseId)} ELECTRICITY`;
}

// ------------------------
// Main Transaction Title Resolver
// ------------------------

export const transaction_title_details = (item: TransactionItem): string => {
  const category = toLower(item?.category);

  switch (category) {
    case 'transfer':
      return `To ${item?.receiverMetaData?.beneficiaryName ?? ''}`;

    case 'funding':
      return `From ${item?.sourceMetaData?.account_name ?? ''}`;

    case 'fx':
      return `Converted ${item?.fx?.fromCurrency} to ${item?.fx?.toCurrency}`;

    case 'bill':
      return resolveBillTitle(item);

    case 'savings':
    case 'loan':
    case 'reward':
    case 'cashback':
      return toUpper(`${item?.comment} Of ${item?.currency}${item?.amount}`);

    case 'card':
      return item?.comment ?? '';
  }

  if (item?.card_acceptor_mcc || item?.card_acceptor_state) {
    return toUpper(item?.description ?? '');
  }

  return '';
};

// ------------------------
// Card Transaction Title
// ------------------------

export const CardTransactionTitleDetails = (item: TransactionItem): string => {
  const merchantName = item?.merchant?.name;

  if (!merchantName) return '';
  return merchantName !== 'Maplerad' ? merchantName : 'BoldSwitch';
};

export const pos_transaction_title_details = (item: any): string => {
  if (item?.accountName) {
    return `From ${item?.accountName}`;
  }

  switch (item?.collectionMethod) {
    case 'pending':
      return `Pos Transaction`;

    case 'qrcode':
      return `Pos Through Qrcode`;

    case 'bank-transfer':
      return `Pos Through Bank Transfer`;

    case 'face-pay':
      return `Pos Through Face Pay`;

    case 'card':
      return `Pos Through Card`;
  }

  return '';
};

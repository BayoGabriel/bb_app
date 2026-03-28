type TransactionItem = Record<string, any>;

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

export const transaction_details_result = (item: TransactionItem): any => {
  const category = toLower(item?.category);

  switch (category) {
    case 'transfer':
      return [
        {
          label: 'Transaction Type',
          description: item?.isBold
            ? 'BoldSwitch to BoldSwitch'
            : 'Bank Transfer',
          type: 'normal',
        },
        { type: 'transfer' },
        {
          label: 'Remarks',
          description: item?.comment ? item?.comment : '...',
          type: 'normal',
        },
        {
          label: 'Transaction Reference',
          description: item?.TRANS_ID,
        },
      ];

    case 'funding':
      return [
        {
          label: 'Transaction Type',
          description: item?.isBold
            ? 'BoldSwitch to BoldSwitch'
            : 'Bank Transfer',
          type: 'normal',
        },
        { type: 'transfer' },
        {
          label: 'Remarks',
          description: item?.comment ? item?.comment : '...',
          type: 'normal',
        },
        {
          label: 'Transaction Reference',
          description: item?.TRANS_ID,
        },
      ];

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

function resolveBillTitle(item: TransactionItem): any {
  const category = toLower(item?.billData?.billType);
  const serviceId = item?.billData?.billType ?? '';
  const baseId = serviceId.split('-')[0];

  if (category === 'airtime') {
    return [
      { label: 'Transaction Type', description: 'Airtime', type: 'normal' },
      {
        label: 'Service Provider',
        description: item?.billData?.serviceID,
        type: 'normal',
      },
      {
        label: 'Recipient Mobile',
        description: item?.billData?.billerNumber,
        type: 'normal',
      },
      {
        label: 'Transaction Reference',
        description: item?.TRANS_ID,
      },
    ];
  }

  if (DATA_CATEGORIES.has(category)) {
    return [
      { label: 'Transaction Type', description: 'Data', type: 'normal' },
      {
        label: 'Service Provider',
        description: item?.billData?.serviceID,
        type: 'normal',
      },
      {
        label: 'Data Package',
        description: item?.billData?.variationCode,
        type: 'normal',
      },
      {
        label: 'Recipient Mobile',
        description: item?.billData?.billerNumber,
        type: 'normal',
      },
      {
        label: 'Transaction Reference',
        description: item?.TRANS_ID,
      },
    ];
  }

  if (AIRTIME_CATEGORIES.has(category)) {
    return [
      { label: 'Transaction Type', description: 'Airtime', type: 'normal' },
      {
        label: 'Service Provider',
        description: item?.billData?.serviceID,
        type: 'normal',
      },
      {
        label: 'Recipient Mobile',
        description: item?.billData?.billerNumber,
        type: 'normal',
      },
      {
        label: 'Transaction Reference',
        description: item?.TRANS_ID,
      },
    ];
  }

  if (TV_CATEGORIES.has(category)) {
    return [
      { label: 'Transaction Type', description: 'TV Cable', type: 'normal' },
      {
        label: 'Package',
        description: item?.billData?.variationCode,
        type: 'normal',
      },
      {
        label: 'Service Provider',
        description: item?.billData?.serviceID,
        type: 'normal',
      },
      {
        label: 'Amount',
        description: item?.amount,
        type: 'normal',
      },
      {
        label: 'Smart Card Number',
        description: item?.billData?.billerNumber,
        type: 'normal',
      },
      {
        label: 'Transaction Reference',
        description: item?.TRANS_ID,
      },
    ];
  }

  // Electricity or Others
  return [
    { label: 'Token', description: item?.comment, type: 'normal' },
    {
      label: 'Electricity Type',
      description: item?.billData?.variationCode,
      type: 'normal',
    },
    {
      label: 'Transaction Type',
      description: item?.billData?.serviceID,
      type: 'normal',
    },
    {
      label: 'Amount',
      description: item?.amount,
      type: 'normal',
    },
    {
      label: 'Meter Number',
      description: item?.billData?.billerNumber,
      type: 'normal',
    },
    {
      label: 'Transaction Reference',
      description: item?.TRANS_ID,
    },
  ];
}

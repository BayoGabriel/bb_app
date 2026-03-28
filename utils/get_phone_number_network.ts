export function get_network_provider(phoneNumber: string, details: any) {
  const mtnPatterns = [
    /^0803/,
    /^0703/,
    /^0903/,
    /^0806/,
    /^0706/,
    /^0813/,
    /^0810/,
    /^0814/,
    /^0816/,
    /^0803/,
    /^0703/,
    /^0903/,
    /^0806/,
    /^0706/,
    /^0813/,
    /^0810/,
    /^0814/,
    /^0816/,
    /^704/,
    /^0704/,
  ];

  const gloPatterns = [
    /^0805/,
    /^0705/,
    /^0905/,
    /^0807/,
    /^0815/,
    /^0811/,
    /^0905/,
    /^0805/,
    /^0705/,
    /^0905/,
    /^0807/,
    /^0815/,
    /^0811/,
    /^0905/,
  ];
  const nineMobilePatterns = [
    /^0809/,
    /^0909/,
    /^0817/,
    /^0818/,
    /^0809/,
    /^0909/,
    /^0817/,
    /^0818/,
  ];

  const airtelPatterns = [
    /^0802/,
    /^0902/,
    /^0701/,
    /^0808/,
    /^0708/,
    /^0812/,
    /^0904/,
    /^0802/,
    /^0902/,
    /^0904/,
    /^0701/,
    /^0808/,
    /^0708/,
    /^0812/,
  ];

  if (mtnPatterns.some((pattern) => pattern.test(phoneNumber))) {
    const fineDetails = details?.find(
      (item: any) => item?.image_state?.toLowerCase() === 'mtn'
    );

    return fineDetails;
  } else if (gloPatterns.some((pattern) => pattern.test(phoneNumber))) {
    const fineDetails = details?.find(
      (item: any) => item?.image_state?.toLowerCase() === 'glo'
    );

    return fineDetails;
  } else if (nineMobilePatterns.some((pattern) => pattern.test(phoneNumber))) {
    const fineDetails = details?.find(
      (item: any) => item?.image_state?.toLowerCase() === 'etisalat'
    );

    return fineDetails;
  } else if (airtelPatterns.some((pattern) => pattern.test(phoneNumber))) {
    const fineDetails = details?.find(
      (item: any) => item?.image_state?.toLowerCase() === 'airtel'
    );

    return fineDetails;
  } else {
    return 'Unknown Network';
  }
}

import CONSTANT from '@/constants/contants';

export const get_image_uri = (path?: string | null) => {
  if (!path) return undefined;

  return {
    uri: `${CONSTANT.AMAZON_BUCKET}${path}`,
  };
};

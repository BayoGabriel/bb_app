import { use_collection_face_pay_mutation } from '@/api/services/dashboard_services/collect_services/collection_face_pay_services';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Face_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/face_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { uriToBase64 } from '@/helper_functions/payment_collection_helper_function/face_pay_helper_function';
import { prepareImage } from '@/utils/image_manipulator';
import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { Alert } from 'react-native';

const face_pay_model = () => {
  const { status, setStatus, loaderRef, errorModalRef } =
    use_Global_State_Modal_Handler();

  const { params } = app_screen_extra_context_data();

  const {
    cameraRef,
    howItWorksModalRef,
    benficiaryRef,
    zoom,
    setZoom,
    permission,
    requestPermission,
    beneficiary_details,
    set_beneficiary_details,
  } = use_Face_Pay_Context_Modal_Handler();

  useEffect(() => {
    const handleRequest = async () => {
      const { status } = await requestPermission();

      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'Camera access is needed to scan barcodes.',
        );
      }
    };

    handleRequest();
  }, []);

  const handle_data_response = (data: any) => {
    set_beneficiary_details(data);

    setTimeout(() => {
      loaderRef.current?.close();

      setTimeout(() => {
        benficiaryRef.current?.expand();
      }, 200);
    }, 400);
  };

  const mutation = use_collection_face_pay_mutation(
    setStatus,
    loaderRef,
    errorModalRef,
    params?.paymentReference,
    handle_data_response,
  );

  const analyze_pics = async (uri: any) => {
    const base64 = await uriToBase64(uri, true);

    if (base64) {
      const data = await prepareImage(base64);

      mutation?.mutate({
        paymentReference: params?.paymentReference,
        companyID: params?.companyID,
        faceBase64Image: data,
        type: 'face',
      });
    }
  };

  const handle_take_picture = async () => {
    if (cameraRef.current) {
      loaderRef.current?.expand();

      const photo = await cameraRef?.current?.takePictureAsync({
        quality: 1,
        base64: true,
        skipProcessing: true,
      });

      await analyze_pics(photo.uri);
    }
  };

  const handle_router_to_transfer = () => {
    router.replace({
      pathname: `/dashboard/payment_collection/Scan_And_Pay_Face_Pay_Enter_Pin`,
      params: {
        face_details: JSON.stringify({ ...params, ...beneficiary_details }),
      },
    });
  };

  return useMemo(
    () => ({
      status,
      setStatus,
      loaderRef,
      errorModalRef,
      cameraRef,
      howItWorksModalRef,
      zoom,
      setZoom,
      permission,
      requestPermission,
      handle_take_picture,
      benficiaryRef,
      beneficiary_details,
      handle_router_to_transfer,
    }),
    [status, setStatus, loaderRef, errorModalRef, beneficiary_details],
  );
};

export default face_pay_model;

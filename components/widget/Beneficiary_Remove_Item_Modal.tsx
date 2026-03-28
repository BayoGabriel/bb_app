import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Image, Platform, StyleSheet, View } from 'react-native';

// import { COLORS, SIZES } from "constants/theme";
// import IMAGES from "../../constants/images";

// import BottomSheetModal from "../shared/BottomSheetModal";
// import GlobalAppButton from "../atoms/Buttons/GlobalAppButton";
// import AppText from "../../components/shared/Text";
import { useQueryClient } from '@tanstack/react-query';
import { SIZES } from '@/constants/font_size';
import { COLORS } from '@/constants/Colors';
import App_Text from '../ui/Text';
import Global_App_Button from '../ui/buttons/Global_App-Button';
// import {
//   deleteBeneficiary,
//   endPointDeleteBeneficiary,
// } from "../../services/Transfer";
// import { UseMutateDataWithRQtoUpdateData } from "../../hooks/useMutateDataWithRQ";

interface BeneficiaryModal {
  setVisibility: any;
  visible: boolean;
  groupName: string;
  groupID: string;
  queryId?: string;
  queryParam?: any;
}

export default function Beneficiary_Remove_Item_Modal({
  visible,
  setVisibility,
  groupName,
  groupID,
  queryId,
  queryParam,
}: BeneficiaryModal) {
  const queryClient = useQueryClient();

  // Local function to remove beneficiary immediately
  // const removeBeneficiaryLocally = () => {
  //   queryClient.setQueryData("beneficiaries", (oldData) => {
  //     const newData = oldData?.data?.beneficiaries?.filter(
  //       (item) => item._id !== groupID
  //     );

  //     return newData;
  //   });
  // };

  // const { mutate, isLoading } = UseMutateDataWithRQtoUpdateData({
  //   endpoint: endPointDeleteBeneficiary,
  //   connectionId: "beneficiaries",
  // });

  // const handleRemove = () => {
  //   removeBeneficiaryLocally(); // Remove locally first
  //   mutate(
  //     { _id: groupID },
  //     {
  //       onSuccess(data) {
  //         queryClient.invalidateQueries([queryId, queryParam]);
  //         setVisibility(!visible);
  //       },
  //       // onError() {
  //       //   setNotificationModal(!notificationModal)
  //       // }
  //     }
  //   ); // Trigger the mutation
  // };

  return (
    <BottomSheetModal
      visible={visible}
      setVisibility={() => setVisibility(!visible)}
      componentStyle={styles.ComponentStyle}
      Component={
        <>
          <View style={styles.topContainerInner}>
            {/* <Image source={IMAGES.modalErrorIcon} style={styles.addIconStyle} /> */}
            <App_Text title="Delete Beneficiary" style={styles.titleStyle} />
            <App_Text
              title={`Are you sure you want to remove \n ${groupName} from your beneficiaries list?`}
              style={styles.subTitle}
            />
          </View>

          <View style={styles.buttonContainer}>
            <Global_App_Button
              title="Cancel"
              onPress={() => setVisibility(!visible)}
              backgroundColor={COLORS.lightBlueBackground}
              titleColor={COLORS.steelBlue}
              borderColor={COLORS.lightBlueBackground}
              borderWidth={1}
              width={'48%'}
            />
            <Global_App_Button
              title="Remove"
              onPress={() => {}}
              backgroundColor={COLORS.Primary}
              titleColor={COLORS.white}
              borderColor={COLORS.brandDarkColor}
              borderWidth={1}
              width={'48%'}
              // disable={isLoading}
              // loading={isLoading}
            />
          </View>
        </>
      }
    />
  );
}

const styles = StyleSheet.create({
  topContainerInner: {
    alignItems: 'center',
    gap: 13,
  },
  ComponentStyle: {
    padding: 20,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 280,
  },

  titleStyle: {
    textAlign: 'center',
    fontSize: SIZES.large,
  },

  subTitle: {
    textAlign: 'center',
    fontSize: SIZES.medium,
    color: COLORS.lightBlack,
    fontWeight: '400',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    // justifyContent: 'space-between'
  },

  addIconStyle: {
    height: 56,
    width: 56,
  },
});

import { SPINNER } from '@/assets';
import { COLORS } from '@/constants/Colors';
import CONSTANT from '@/constants/contants';
import { beneficiary_item_list_props } from '@/types/components_types/widget_type';
import { MaterialIcons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Beneficiary_Item_List = ({
  item,
  tag,
  category,
  onPress,
  onPress_Top,
  textImage,
  icon,
  queryId,
  queryParam,
}: beneficiary_item_list_props) => {
  return (
    <>
      <TouchableOpacity onPress={onPress}>
        <View style={styles.listItem}>
          {textImage ? (
            <>{icon}</>
          ) : (
            <Image
              source={
                item?.beneficiaryProfilePhotoExt
                  ? {
                      uri: `${CONSTANT.AMAZON_BUCKET}${item?.beneficiaryProfilePhotoExt}`,
                    }
                  : SPINNER
              }
              style={styles.ImageStyle}
            />
          )}
          {/* Leading icon */}
          <View style={styles.listItemContent}>
            <Text>{tag}</Text>
            <Text style={styles.subtitle}>{category}</Text>
          </View>
          <TouchableOpacity onPress={onPress_Top}>
            <MaterialIcons
              name="more-vert" // Change this icon as needed
              size={24}
              color="black"
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>

      {/* <Beneficiary_Remove_Item_Modal
        setVisibility={setShowModal}
        visible={showModal}
        groupName={item.tag}
        groupID={item._id}
        queryId={queryId}
        queryParam={queryParam}
      /> */}
    </>
  );
};

const styles = StyleSheet.create({
  ImageStyle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    // objectFit: 'cover'
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },

  listItemContent: {
    flex: 1,
    marginLeft: 12,
  },
  subtitle: {
    color: COLORS.greyLigthText,
    marginTop: 4,
  },
});
export default Beneficiary_Item_List;

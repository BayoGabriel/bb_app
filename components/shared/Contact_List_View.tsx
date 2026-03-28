import { Flexible_Search_Icon } from '@/assets';
import Body_Container from '@/layouts/Body_Container';
import { contact_list_view_styles } from '@/styles/components_styles/shared_styles/contact_list_view_styles';
import {
  contact_array_list_type,
  contact_list_view_type,
} from '@/types/components_types/shared_types';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useRef, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import List_Skeleton_Loader from '../loaders/List_Skeleton_Loader';
import App_Text from '../ui/Text';
import Contact_List_Container from '../widget/Contact_List_Container';
import Empty_Container from '../widget/Empty_Container';
import Search_Input from '../widget/Search_Input';

const Contact_List_View = ({
  contactModalRef,
  contactList,
  collectUserDetails,
  isLoading,
}: contact_list_view_type) => {
  const [search, setSearch] = useState<string>('');
  const [searchList, setSearchList] = useState<any>([]);

  const { height } = useWindowDimensions();

  const handleSearchForList = (text: string) => {
    setSearch(text);

    const filterThroughNames = contactList.filter((item: any) =>
      item.firstName?.toLowerCase().includes(text?.toLowerCase()),
    );

    if (text.length > 0) {
      setSearchList(filterThroughNames);
    } else {
      setSearch(text);
    }
  };

  return (
    <>
      <Body_Container
        MainContainer={{
          paddingHorizontal: 0,
        }}
        app_bar_main_Styles={{ paddingHorizontal: 20, paddingBottom: 5 }}
        closing={true}
        onPress={() => {
          contactModalRef.current?.close();
        }}
        scroll={false}
        navTitle="Contact"
        children={
          <View
            style={[
              contact_list_view_styles.container,
              { height: height * 0.91 },
            ]}
          >
            <Search_Input
              value={search}
              onChangeText={handleSearchForList}
              placeholder="Search"
              leftIcon={<Flexible_Search_Icon />}
            />

            <View style={contact_list_view_styles.contact}>
              <View style={contact_list_view_styles.contactTitle}>
                <App_Text
                  title="All contact"
                  style={contact_list_view_styles.contactTitleContent}
                />
              </View>

              <View style={contact_list_view_styles.contactTitleNative}>
                {search.length > 0 ? (
                  <Contact_Array_List
                    contactList={searchList}
                    collectUserDetails={collectUserDetails}
                  />
                ) : (
                  <Contact_Array_List
                    contactList={contactList}
                    collectUserDetails={collectUserDetails}
                    isLoading={isLoading}
                  />
                )}
                {/* <ContactListContainer pattern={true} /> */}

                {/* <ContactListContainer pattern={true} />

                <ContactListContainer pattern={false} /> */}
              </View>
            </View>
          </View>
        }
      />
    </>
  );
};

export default Contact_List_View;

const Contact_Array_List = ({
  contactList,
  collectUserDetails,
  isLoading,
}: contact_array_list_type) => {
  const refList: any = useRef<any>(null);

  return (
    <>
      {isLoading ? (
        <List_Skeleton_Loader count={5} height={100} />
      ) : (
        <BottomSheetFlatList
          ref={refList}
          data={contactList && contactList}
          keyExtractor={(key: any, index: any) => index?.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 350,
            //   transform: [{scaleX: -1}],
          }}
          ListEmptyComponent={<Empty_Container title={'Empty Contact List'} />}
          // estimatedItemSize={400}
          onEndReachedThreshold={0.2}
          renderItem={({ item, index }: any) => (
            <Contact_List_Container
              pattern={false}
              name={item?.firstName}
              number={item?.phoneNumbers ? item?.phoneNumbers[0]?.number : ''}
              getUserDetails={() => {
                collectUserDetails(item);
              }}
            />
          )}
        />
      )}
    </>
  );
};

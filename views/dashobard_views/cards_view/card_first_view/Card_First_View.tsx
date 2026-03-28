import { COMING_SOON } from '@/assets';
import { physical_card_modal_type } from '@/components/modals/Physical_Card_Modal';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React, { Fragment } from 'react';
import { Image, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Tabs_Buttons from './card_first_view_components/Tabs_Buttons';

const Card_First_View = () => {
  // const {
  //   activeTab,
  //   handleOpenReviewVirtualCardModal,
  //   activedCard,
  //   showCardDetails,
  // } = cards_model();
  // const details_data = [
  //   {
  //     icon: <Instant_Issuance />,
  //     firstText: "Instant Issuance",
  //     secondText: "Get your card instantly, no physical delivery needed.",
  //   },
  //   {
  //     icon: <Contactless_Payment />,
  //     firstText: "Contactless Payments",
  //     secondText:
  //       "Enable secure and hassle-free transactions for online purchases.",
  //   },
  //   {
  //     icon: <Security />,
  //     firstText: "Security",
  //     secondText:
  //       "Enhanced safety with no physical card to lose. CBN licensed.",
  //   },
  // ];
  const items = [
    'Convenient access to your funds anytime, anywhere.',
    'Accepted globally for both online and in-store purchases.',
    'Enhanced security and easy management.',
  ];
  return (
    <Fragment>
      <ScrollView style={{ backgroundColor: COLORS.white }}>
        <View
          style={{
            paddingHorizontal: 20,
            backgroundColor: COLORS.white,
            flexDirection: 'column',
            // alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            height: '100%',
            flex: 1,
          }}
        >
          <View style={{ width: '100%', marginTop: 20 }}>
            <App_Text
              title="My Card"
              style={{
                fontSize: SIZES.lxLarge,
                fontWeight: 500,
                color: COLORS.darkText,
              }}
            />
          </View>

          <Tabs_Buttons />

          <View style={physical_card_modal_type.content}>
            <View style={{ height: 140, width: '100%' }}>
              <Image
                source={COMING_SOON}
                style={{ height: '100%', width: '100%' }}
              />
            </View>

            <App_Text
              title="Boldswitch Virtual Card"
              style={physical_card_modal_type.title}
            />
            <View
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                width: '100%',
                gap: 2,
              }}
            >
              {items.map((item: any, index: number) => (
                <Text key={index} style={physical_card_modal_type.subTitle}>
                  {'\u2022'} {item}
                </Text>
              ))}
            </View>
          </View>
          {/* 
          {showCardDetails ? (
            <View style={card_styles.imgContainer}>
              <Image source={EMPTY_CARD} style={card_styles.img} />
              {activedCard === "activated" && (
                <View style={card_styles.imgContainer2}>
                  <View
                    style={{
                      flexDirection: "column",
                      zIndex: 1,
                      gap: 2,
                      width: "100%",
                      padding: 30,
                      marginTop: 60,
                    }}
                  >
                    <App_Text
                      title="** 5050"
                      style={{
                        fontSize: SIZES.lmxLarge,
                        fontWeight: 500,
                        color: COLORS.white,
                      }}
                    />
                    <App_Text
                      title="Jane Kent"
                      style={{
                        fontSize: SIZES.miniSmall,
                        fontWeight: 500,
                        color: COLORS.paleGray,
                      }}
                    />
                  </View>
                </View>
              )}
            </View>
          ) : (
            <Main_Card />
          )}

          {activedCard === "activated" ? (
            <View
              style={{
                width: "100%",
                marginTop: -10,
                flexDirection: "column",
                gap: 20,
              }}
            >
              <Card_Buttons />
              <Card_Balance />
              <Withdraw_And_Fund_Buttons />
              <Recent_Activities />
            </View>
          ) : (
            <>
              {activeTab === "virtual" && (
                <View
                  style={{
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    width: "100%",
                  }}
                >
                  <View
                    style={{
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      width: "100%",
                      padding: 20,
                    }}
                  >
                    {details_data.map((item: any, index: number) => (
                      <Icon_And_Text_And_Loading_Text
                        key={index}
                        firstText={item.firstText}
                        secondText={item.secondText}
                        icon={item.icon}
                      />
                    ))}
                  </View>

                  <View style={card_styles.issuingFeeContainer}>
                    <Issuing_Fee />
                  </View>

                  <App_Button
                    title="Get Card"
                    onPress={handleOpenReviewVirtualCardModal}
                    style={{ marginTop: 20 }}
                    titleColor={COLORS.white}
                    borderRadius={20}
                  />
                </View>
              )}
            </>
          )} */}
        </View>
      </ScrollView>
    </Fragment>
  );
};

export default Card_First_View;

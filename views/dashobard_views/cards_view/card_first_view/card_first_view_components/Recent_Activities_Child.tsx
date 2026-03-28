import { Search_Icon } from "@/assets";
import { COLORS } from "@/constants/Colors";
import beneficiary_styles from "@/styles/dashboard_styles/beneficiary_styles";
import { beneficiary_props } from "@/types/components_types/widget_type";
import React, { useState } from "react";
import { FlatList, TextInput, View } from "react-native";
import Empty_Container from "@/components/widget/Empty_Container";
import Item_List_Loader from "@/components/ui/Item_List_Loader";
import Two_Icons_Two_Texts from "./Two_Icons_Two_Texts";
import Non_Empty_Recent_Activities from "./Non_Empty_Recent_Activities";

const Recent_Activities_Child = ({
  isLoading,
  beneficiaryData,
  onPressMethod,
  search_state = false,
}: beneficiary_props) => {
  const [beneficiary, setBeneficiary] = useState("");

  const [search, setSearch] = useState([]);

  const handle_search = (text: string) => {
    setBeneficiary(text);

    // if(text.length > 0){
    //   const value = beneficiaryData?.filter((item: any) => item)
    // }
  };
  const testData = [
    {
      firstText: "Online Shopping at XYZ",
      secondText: "2023-01-15 10:35AM",
      icon: 1000,
      icon2: "fee",
    },
    {
      firstText: "Online Shopping at XYZ",
      secondText: "2023-01-15 10:35AM",
      icon: 1000,
      icon2: "fee",
    },
    {
      firstText: "Online Shopping at XYZ",
      secondText: "2023-01-15 10:35AM",
      icon: 1000,
      icon2: "fee",
    },
    {
      firstText: "Online Shopping at XYZ",
      secondText: "2023-01-15 10:35AM",
      icon: 1000,
      icon2: "fee",
    },
  ];
  return (
    <View>
      {search_state && (
        <View style={beneficiary_styles.searchContainer}>
          <TextInput
            placeholder="Activities"
            placeholderTextColor={COLORS.greyBlue}
            value={beneficiary}
            onChangeText={handle_search}
            style={beneficiary_styles.textInputStyle}
          />
          <View style={beneficiary_styles.searchIconStyle}>
            <Search_Icon />
          </View>
        </View>
      )}
      {isLoading ? (
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={(key: any, index) => index?.toString()}
          renderItem={({ index }) => <Item_List_Loader key={index} />}
        />
      ) : (
        <FlatList
          data={testData?.slice(0, 3)}
          keyExtractor={(item, index) => index?.toString()}
          style={{
            width: "100%",
            backgroundColor: COLORS.Secondary,
            padding: 10,
            borderRadius: 20,
            flexDirection: "column",
            gap: 10,
          }}
          renderItem={({ item }) => (
            <View style={{ gap: 10 }}>
              <Non_Empty_Recent_Activities
                firstText={item?.firstText}
                secondText={item?.secondText}
                icon={item?.icon}
                icon2={item?.icon2}
              />
            </View>
          )}
          ListEmptyComponent={() => (
            <Empty_Container title={"No recent activity"} />
          )}
        />
      )}
    </View>
  );
};

export default Recent_Activities_Child;

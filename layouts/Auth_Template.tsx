import App_Bar from '@/components/shared/App_Bar';
import { Render_Central_Bank_And_Ndic_Note } from '@/components/shared/Render_Central_Bank_And_Ndic_Note';
import Go_Back from '@/components/ui/Go_Back';
import Animation from '@/components/widget/Animation';
import { template_style } from '@/styles/auth_styles/auth_template_styles';
import global_styles from '@/styles/general_styles/global_style';
import { template_props } from '@/types/general_types/general_type';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Auth_Template: React.FC<template_props> = ({
  children,
  hideGoBack,
  style,
  title,
  IconTrail = null,
  authForTitle = false,
  hideTrailing = false,
  remove_go_back = true,
  authTitle,
  licenced,
  functions_id,
  num,
}) => {
  const insets = useSafeAreaInsets();

  const navigation = useNavigation();
  return (
    <ScrollView
      contentContainerStyle={[
        template_style.container,
        { paddingBottom: insets.bottom + 16 },
        style,
      ]}
    >
      <StatusBar style="dark" />

      {!hideGoBack ? (
        <Animation
          Component={
            <>
              {!authForTitle ? (
                <Go_Back
                  onPress={() => {
                    navigation.goBack();
                  }}
                />
              ) : (
                <View style={global_styles.rowAlignCenter}>
                  <Text style={global_styles.advTitleText}>{authTitle}</Text>
                </View>
              )}
            </>
          }
        />
      ) : (
        <App_Bar
          title={title}
          leadingIcon
          trailingIcon
          IconTrail={IconTrail}
          hideTrailing={hideTrailing}
          functions_id={functions_id}
          num={num}
          remove_go_back={remove_go_back}
        />
      )}

      {children}

      {licenced && <Render_Central_Bank_And_Ndic_Note />}
    </ScrollView>
  );
};

export default Auth_Template;

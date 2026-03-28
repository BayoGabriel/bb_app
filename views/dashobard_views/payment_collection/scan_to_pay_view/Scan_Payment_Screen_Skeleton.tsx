import { payment_collection_skeleton_style } from '@/types/dashboard_types/payment_collection_skeleton';
import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { Dimensions, View } from 'react-native';

const { width } = Dimensions.get('window');

const Payment_Screen_Skeleton = () => {
  const colorMode = 'light'; // You can make this dynamic based on your theme

  return (
    <View style={payment_collection_skeleton_style.container}>
      {/* Header */}
      {/* <View style={payment_collection_skeleton_style.header}>
        <Skeleton colorMode={colorMode} width={40} height={40} radius="round" />
      </View> */}

      {/* Account Info Section */}
      <View style={payment_collection_skeleton_style.accountSection}>
        <View style={payment_collection_skeleton_style.accountHeader}>
          <Skeleton
            colorMode={colorMode}
            width={50}
            height={50}
            radius="round"
          />
          <View style={payment_collection_skeleton_style.accountDetails}>
            <Skeleton
              colorMode={colorMode}
              width={120}
              height={20}
              radius={4}
            />
            <View style={{ height: 8 }} />
            <Skeleton
              colorMode={colorMode}
              width={200}
              height={14}
              radius={4}
            />
          </View>
        </View>
      </View>

      {/* Amount Section */}
      <View style={payment_collection_skeleton_style.amountSection}>
        <Skeleton colorMode={colorMode} width={150} height={16} radius={4} />
        <View style={{ height: 12 }} />
        <Skeleton colorMode={colorMode} width={180} height={32} radius={4} />
        <View style={{ height: 12 }} />
        <Skeleton colorMode={colorMode} width={220} height={14} radius={4} />
      </View>

      {/* QR Code Section */}
      <View style={payment_collection_skeleton_style.qrSection}>
        <Skeleton colorMode={colorMode} width={100} height={16} radius={4} />
        <View style={{ height: 8 }} />
        <Skeleton colorMode={colorMode} width={180} height={14} radius={4} />
        <View style={{ height: 24 }} />

        {/* QR Code Placeholder */}
        <Skeleton colorMode={colorMode} width={220} height={220} radius={16} />

        <View style={{ height: 16 }} />
        <Skeleton colorMode={colorMode} width={150} height={14} radius={4} />
      </View>

      {/* Payment Options */}
      <View style={payment_collection_skeleton_style.optionsSection}>
        {/* Pay with Face */}
        <View style={payment_collection_skeleton_style.optionCard}>
          <View style={payment_collection_skeleton_style.optionContent}>
            <Skeleton
              colorMode={colorMode}
              width={40}
              height={40}
              radius="round"
            />
            <View style={payment_collection_skeleton_style.optionText}>
              <Skeleton
                colorMode={colorMode}
                width={120}
                height={18}
                radius={4}
              />
              <View style={{ height: 6 }} />
              <Skeleton
                colorMode={colorMode}
                width={180}
                height={14}
                radius={4}
              />
            </View>
          </View>
          <Skeleton colorMode={colorMode} width={20} height={20} radius={4} />
        </View>

        <View style={{ height: 12 }} />

        {/* Bank Transfer */}
        <View style={payment_collection_skeleton_style.optionCard}>
          <View style={payment_collection_skeleton_style.optionContent}>
            <Skeleton
              colorMode={colorMode}
              width={40}
              height={40}
              radius="round"
            />
            <View style={payment_collection_skeleton_style.optionText}>
              <Skeleton
                colorMode={colorMode}
                width={160}
                height={18}
                radius={4}
              />
              <View style={{ height: 6 }} />
              <Skeleton
                colorMode={colorMode}
                width={200}
                height={14}
                radius={4}
              />
            </View>
          </View>
          <Skeleton colorMode={colorMode} width={20} height={20} radius={4} />
        </View>
      </View>

      {/* Cancel Button */}
      <View style={payment_collection_skeleton_style.cancelButton}>
        <Skeleton
          colorMode={colorMode}
          width={width - 48}
          height={50}
          radius={12}
        />
      </View>
    </View>
  );
};

export default Payment_Screen_Skeleton;

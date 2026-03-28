import { COLORS } from '@/constants/Colors';
import { skeleton_props } from '@/types/general_types/general_type';
import { MotiView } from 'moti';
import { Skeleton as Skeletons } from 'moti/skeleton';
import React from 'react';

const Skeleton: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={['#E5E5E5', '#FBFBFB', '#FBFBFB', '#CCCCCC']}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export const Skeleton_Super_Saver: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={[
          COLORS.CharcoalBlue,
          '#535353',
          COLORS.CharcoalBlue,
          '#535353',
          COLORS.CharcoalBlue,
        ]}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export const Skeleton_Color: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={[
          COLORS.Primary,
          '#84a1ff',
          COLORS.Primary,
          '#84a1ff',
          COLORS.Primary,
        ]}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export const Skeleton_Loan_Color: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={[
          COLORS.lightPreviewBg,
          '#96ad88',
          COLORS.lightPreviewBg,
          '#96ad88',
          COLORS.lightPreviewBg,
        ]}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export const Skeleton_Active_Loan_Color: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={[
          COLORS.BrandSubColor,
          '#9286ac',
          COLORS.BrandSubColor,
          '#9286ac',
          COLORS.BrandSubColor,
        ]}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export const Skeleton_White_Color: React.FC<skeleton_props> = ({
  width,
  height,
  variant = 'box',
  newStyles,
}) => {
  return (
    <MotiView style={newStyles}>
      <Skeletons
        width={width}
        height={height}
        colorMode="light"
        colors={[
          COLORS.WhiteBlue,
          '#F8F5FFFF',
          COLORS.WhiteBlue,
          '#F8F5FFFF',
          COLORS.WhiteBlue,
        ]}
        radius={variant === 'circle' ? 'round' : undefined}
      />
    </MotiView>
  );
};

export default Skeleton;

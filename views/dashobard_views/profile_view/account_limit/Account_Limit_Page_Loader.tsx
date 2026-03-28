import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { MotiView } from 'moti';
import { Skeleton } from 'moti/skeleton';
import React from 'react';
import { StyleSheet, View } from 'react-native';

// ─── Color mode ───────────────────────────────────────────────────────────────
const colorMode = 'light'; // change to 'dark' if needed

// ─── Skeleton wrapper ─────────────────────────────────────────────────────────
const Sp = ({
  width,
  height,
  radius = 8,
}: {
  width: number | string;
  height: number;
  radius?: number;
}) => (
  <Skeleton
    colorMode={colorMode}
    width={width as number}
    height={height}
    radius={radius}
  />
);

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Account_Limits_Skeleton_Loader() {
  return (
    // <SafeAreaView style={styles.safe}>
    <Body_Container
      navTitle="Account Limits"
      app_bar_main_Styles={[
        bills_first_screen_styles.app_bar_main_Styles,
        bills_first_screen_styles.app_bar_main_adv_Styles,
      ]}
      MainContainer={[
        bills_first_screen_styles.mainContainer_Style,
        styles.safe,
      ]}
      children={
        <View style={{ paddingHorizontal: 20, paddingVertical: 20 }}>
          {/* Section title */}
          <MotiView style={styles.sectionTitle}>
            <Sp width={130} height={24} radius={6} />
          </MotiView>

          {/* Tier tabs */}
          <View style={styles.tabRow}>
            {[80, 60, 60].map((w, i) => (
              <MotiView key={i} style={i === 0 ? styles.tabActive : styles.tab}>
                <Sp width={w} height={18} radius={20} />
              </MotiView>
            ))}
          </View>

          {/* Card */}
          <View style={styles.card}>
            {/* Card top row */}
            <View style={styles.cardHeader}>
              <View>
                <Sp width={140} height={22} radius={6} />
                <View style={{ height: 8 }} />
                <Sp width={120} height={16} radius={6} />
              </View>
              {/* Medal icon placeholder */}
              <Sp width={56} height={56} radius={28} />
            </View>

            <View style={styles.divider} />

            {/* Tier Limits label */}
            <Sp width={100} height={18} radius={6} />

            <View style={{ height: 16 }} />

            {/* Limit rows */}
            {[
              { label: 180, value: 90 },
              { label: 140, value: 90 },
              { label: 150, value: 90 },
              { label: 160, value: 90 },
            ].map((row, i) => (
              <View key={i} style={styles.limitRow}>
                <Sp width={row.label} height={15} radius={5} />
                <Sp width={row.value} height={15} radius={5} />
              </View>
            ))}
          </View>
        </View>
      }
      LowerContent={
        <>
          {/* Bottom CTA */}
          <View style={styles.footer}>
            <Sp width={'100%' as any} height={56} radius={32} />
          </View>
        </>
      }
    />
    // </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F5F5F7',
  },
  backBtn: {
    width: 32,
    height: 32,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 16,
  },
  tabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 6,
    gap: 4,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tabActive: {
    backgroundColor: '#EEF0FF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 16,
  },
  limitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 8,
    backgroundColor: '#F5F5F7',
  },
});

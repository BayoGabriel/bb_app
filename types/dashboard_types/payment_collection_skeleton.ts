import { StyleSheet } from 'react-native';

export const payment_collection_skeleton_style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 20,
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  accountSection: {
    backgroundColor: '#F5F5F5',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  accountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountDetails: {
    marginLeft: 12,
    flex: 1,
  },
  amountSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  optionsSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionText: {
    marginLeft: 12,
    flex: 1,
  },
  cancelButton: {
    paddingHorizontal: 24,
    marginTop: 'auto',
    marginBottom: 32,
  },
});

export interface privacy_detail_types {
  title: string;
  icon: any;
  details: { title: string; sub: string }[];
}

export interface document_details_list_props {
  data: privacy_detail_types[];
}

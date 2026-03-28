import { ScaledSheet } from 'react-native-size-matters';

export const badge_styles = ScaledSheet.create({
  button: {
    borderRadius: '20@ms',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '14@ms',
    height: '14@ms',
    backgroundColor: 'red',
    gap: '5@ms',
    borderColor: '#F2F2F3',
  },

  labelStyle: {
    fontWeight: '500',
    fontSize: 8,
    letterSpacing: 0.2,
    color: 'white',
  },
});

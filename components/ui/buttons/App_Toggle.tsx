import { TouchableOpacity, View } from 'react-native'
import { COLORS } from '@/constants/Colors'
import { ScaledSheet } from 'react-native-size-matters'
import { App_Toggle_Type } from '@/types/components_types/ui_types'

const App_Toggle = (props: App_Toggle_Type) => {
  return (
    <View style={props.disableMainContainer ? {} : styles.container}>
      <TouchableOpacity
        style={[
          styles.outter,
          props?.isEnabled ? styles.selectSwitcher : styles.nonSelectSwitcher
        ]}
        activeOpacity={0.8}
        onPress={props?.toggleSwitch}
      >
        <View
          style={[
            styles.inner,
            props?.isEnabled ? styles.innerRight : styles.innerLeft
          ]}
        />
      </TouchableOpacity>
    </View>
  )
}

const styles = ScaledSheet.create({
  outter: {
    width: '40@ms',
    height: 23,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.softLilacColor,
    paddingHorizontal: '2@s',
  },

  inner: {
    width: '18@s',
    height: '18@s',
    backgroundColor: 'white',
    borderRadius: '15@s',
    position: 'absolute',   // allow manual placement
  },

  innerLeft: {
    left: 2,
  },

  innerRight: {
    right: 2,
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectSwitcher: {
    backgroundColor: COLORS.Primary,
  },

  nonSelectSwitcher: {
    backgroundColor: COLORS.softLilacColor,
  },
})

export default App_Toggle

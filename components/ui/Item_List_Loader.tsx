import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Skeleton } from 'moti/skeleton'

const Item_List_Loader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.listItem}>
        <Skeleton radius={'round'} height={42} width={42} colorMode="light" />
        {/* Leading icon */}
        <View style={styles.listItemContent}>
          <Skeleton height={20} width={'50%'} colorMode="light" />
          <View style={styles.space} />
          <Skeleton height={20} width={'70%'} colorMode="light" />
        </View>
        <Skeleton height={30} width={10} colorMode="light" />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 5
  },
  space: { marginVertical: 2 },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // padding: 12
    paddingVertical: 12
  },
  listItemContent: {
    flex: 1,
    marginLeft: 12
  }
})

export default Item_List_Loader

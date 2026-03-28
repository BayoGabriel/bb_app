import { StyleSheet, View } from 'react-native'
import React, { memo } from 'react'
import Filter_Card from './Filter_Card'

export interface filter_spacer_type {
  CategoryClick: () => void
  StatusClick: () => void
  category: string
  status: string
}

const FilterSpacer = ({
  CategoryClick,
  StatusClick,
  category,
  status
}: filter_spacer_type) => {
  return (
    <View style={styles.container}>
      <Filter_Card title={category} onPress={CategoryClick} />

      <Filter_Card title={status} onPress={StatusClick} />
    </View>
  )
}

export default memo(FilterSpacer)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  }
})
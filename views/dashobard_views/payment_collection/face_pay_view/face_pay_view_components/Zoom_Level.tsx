import { StyleSheet, View } from 'react-native'
import React from 'react'
import Slider from '@react-native-community/slider'

const Zoom_Slider = ({
  zoom,
  setZoom
}: {
  zoom: number
  setZoom: (value: number) => void
}) => {
  return (
    <View style={{ zIndex: 0 }}>
      <Slider
        minimumValue={0}
        maximumValue={1}
        step={0.01}
        value={zoom}
        onValueChange={setZoom}
        minimumTrackTintColor="#007bff"
        maximumTrackTintColor="#ccc"
        thumbTintColor="#007bff"
      />
    </View>
  )
}

export default Zoom_Slider

const styles = StyleSheet.create({})

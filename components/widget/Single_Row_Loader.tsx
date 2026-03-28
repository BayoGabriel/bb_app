import React from 'react'
import { Skeleton } from 'moti/skeleton'

type SRLInterface = {
  height?: any
  width?: any
}
export default function Single_Row_Loader ({ height, width }: SRLInterface) {
  return (
    <Skeleton height={height || 50} width={width || '100%'} colorMode="light" />
  )
}

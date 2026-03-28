import React, { Fragment } from 'react'
import { children_Props } from '@/types/general_types/general_type'

const Manage_Card_Modal = ({children}: children_Props) => {
  return (
    <Fragment>
        {children}
    </Fragment>
  )
}

export default Manage_Card_Modal
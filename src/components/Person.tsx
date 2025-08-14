import React from 'react'
import {PersonProps} from './person.types'
export const Person = (props:PersonProps) => {
  return (
    <div>Hello {props.name.firstName} {props.name.lastName}</div>
  )
}

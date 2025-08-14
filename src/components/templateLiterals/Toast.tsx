import React from 'react'
/**
 * Position prop can be one of
 * "left-center" | "left-top" | "left-bottom" | "center" | "center-top" |
 * "center-bottom" | "right-center" | "right-top" | "right-bottom"
 */
//We Are makind an combination to allow only this porps as value 
//So we are using template literals as props
type HorizontalPosition = 'left' | 'center' | 'right'
type VerticalPosition = 'top' | 'center' | 'bottom'

type ToastProps = {
  position:
    | Exclude<`${HorizontalPosition}-${VerticalPosition}`, 'center-center'>
    | 'center'
}
export const Toast = ({position}:ToastProps) => {
  return (
    <div>Toast Notification Position -{position}</div>
  )
}

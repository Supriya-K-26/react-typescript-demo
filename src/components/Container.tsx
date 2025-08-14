import React from 'react'
type CointainerProps={
    styles:React.CSSProperties
}
export const Container = (props:CointainerProps) => {
  return (
    <div style={props.styles}>Container</div>
  )
}

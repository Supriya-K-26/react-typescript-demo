import React from 'react'
type StatusProps={
    status:'loading'|'success'|'error'
}
export const Status = (props:StatusProps) => {
    let message
    if(props.status === 'loading')
        message='Loading...'
    else if(props.status === 'error')
        message='Something went wrong'
    else if(props.status === 'success')
        message='Fetched successfully'
  return (
    <div>
        <h2>Staus-{message}</h2>
    </div>
  )
}

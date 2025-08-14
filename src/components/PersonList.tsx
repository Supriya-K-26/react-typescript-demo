import React from 'react'
import{Name} from'./person.types'
type PersonListProps={
    name:Name[]
}
export const PersonList = (props:PersonListProps) => {
  return (
    <div>
         {props.name.map(name=>{
            return(
                <h2>
                    {name.firstName}{name.firstName}
                </h2>
            )
         })}
    </div>
  )
}

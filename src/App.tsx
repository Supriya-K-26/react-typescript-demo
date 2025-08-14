import React from 'react';
import './App.css';
import {Greet} from './components/Greet'
import {Person} from './components/Person'
import {PersonList} from './components/PersonList'
import {Status} from './components/Status'
import {Heading} from './components/Heading'
import {Oscar} from './components/Oscar'
import {Button} from './components/Button'
import {Input} from './components/Input'
import {Container} from './components/Container'
import {ThemeContext, ThemeContextProvider} from './components/context/ThemeContext'
import {Box} from './components/context/Box'
import {List} from './components/Generics/List'
import {RandomNumber} from './components/Restriction/RandomNumber'
import {Toast} from './components/templateLiterals/Toast'
import {CustomButton} from './components/Html/Button'

import {Text} from './components/polymorphic/Text'


function App() {
  const personName={
    firstName:'Supruuu',
    lastName:'Thangam'
}
 const personNameList=[
    {
    firstName:'Dhanamaee ',
    lastName:'CBE'
},
{
    firstName:'Chikku',
    lastName:'TVR'
},
{
    firstName:'Dharshanuu',
    lastName:'MAD'
}
 ]
  return (
    <div className="App">
      {/*<Greet name = 'Supruuu' messageCount={20} isLoggedIn={false}></Greet>
      <Person name={personName}></Person>
      <PersonList name={personNameList}></PersonList>
      <Status status='loading'></Status>
      <Heading>Placeholder text</Heading>
      <Oscar>
        <Heading>Oscar goes to Dicaprio</Heading>
      </Oscar>*/}
      <Button handleClick={(event,id)=>{
        console.log("Button Clicked",event,id)
      }}/>
      <Input value='' handleChange={event=>console.log(event)}/>
      <Container styles={{border:'1px solid black',padding:'1rem'}}/>
      <ThemeContextProvider>
        <Box/>
      </ThemeContextProvider>
      {/* <List First Your We Are Sending String Of What If In Future We want to send arry of number or object so due to duplication of code we are uing generics asT
        items={['Batman', 'Superman', 'Wonder Woman']}
        onClick={item => console.log(item)}
      />
      <List items={[1, 2, 3]} onClick={item => console.log(item)} /> */}
      <List
        items={[
          {
            id: 1,
            first: 'Bruce',
            last: 'Wayne'
          },
          {
            id: 2,
            first: 'Clark',
            last: 'Kent'
          },
          {
            id: 3,
            first: 'Princess',
            last: 'Diana'
          }
        ]}
        onClick={item => console.log(item)}
      />
      <RandomNumber value={10} isPositive />
      <Toast position='center' />
      <CustomButton variant='primary' onClick={() => console.log('Clicked')}>
        Button Label
      </CustomButton>  
      <Text size='lg' as='h1'>
        Heading
      </Text>
      <Text size='md' as='p'>
        Paragraph
      </Text>
      <Text size='sm' color='secondary' as='label' htmlFor='someId'>
        Label
      </Text>          
    </div>
  );
}

export default App;

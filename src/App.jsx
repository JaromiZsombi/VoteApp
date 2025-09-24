import { useState } from 'react' 
import './App.css'
import { VoteList } from './components/VoteList'
import { VoteResult } from './components/VoteResult'
import { data } from './data'
import {Container, Typography} from '@mui/material'



function App() {
  const [options, setOptions] = useState(data)


  return (
    <Container maxWidth="md" sx={{boxShadow:"0 0 15px gray", borderRadius:"5px"}}>
      <Typography variant='h4' align='center' sx={{padding:'1rem'}}>
        Hová menjünk osztálykirándulásra?
      </Typography>
      
      <VoteList options={options} setOptions={setOptions} />
      <VoteResult options = {options}/>
    </Container>
  )
}

export default App

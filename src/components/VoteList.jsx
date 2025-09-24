import {Box} from '@mui/material'
import React from 'react'
import { VoteOption } from './VoteOption'

export const VoteList = ({options, setOptions}) => {
    console.log(options)

  return (
    <Box display="flex" gap = {2} flexWrap="wrap" justifyContent="center" mt={2}>
        {options.map(obj=><VoteOption key={obj.id} {...obj} setOptions={setOptions} options = {options}/>)}
    </Box>
  )
}

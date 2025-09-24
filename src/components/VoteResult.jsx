import { Box, Typography } from '@mui/material';
import React from 'react'

export const VoteResult = ({options}) => {
  console.log(options);

  return (
    <Box>
      <Typography variant='h6'>A szavazás eredménye:</Typography>
      {options.map(obj=>
        <Typography key={obj.id}>{obj.text}:<b>{obj.votes}</b></Typography>
      )}
    </Box>
  )
}
import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export const VoteOption=({id, text, imgUrl, votes, setOptions, options})=> {

  const handleClick=()=>{
    console.log(id)
    setOptions(prev=>prev.map(obj=>obj.id==id ? {...obj,votes:obj.votes+1} : obj))
  }
  
  const maxVotes = Math.max(...options.map(obj=>obj.votes))
  console.log(maxVotes)


  return (
    <Card sx={{ width: 280, boxShadow: (maxVotes!=0 && maxVotes==votes) ? "0 0 15px gold" : "none"}}>
      <CardMedia
        sx={{ height: 140 }}
        image={imgUrl}
        title={text}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {text}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={handleClick}>Szavazok</Button>
      </CardActions>
    </Card>
  );
}
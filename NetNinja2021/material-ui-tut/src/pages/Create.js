import React from 'react'
import { Typography } from '@mui/material'
import { Button } from '@mui/material'
import { ButtonGroup } from '@mui/material' //// grouping button
import { Container } from '@mui/material'   //// wrapper that around contents and applies some and padding to that content
import AcUnitOutlinedIcon from '@mui/icons-material/AcUnitOutlined';
import SendIcon from '@mui/icons-material/Send';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { makeStyles } from '@mui/styles';   //// CANNOT USE THIS ANYMORE, CAN USE sx prop

//// declare styles
const useStyles = makeStyles({
  btn: {
    fontSize: 60,
    backgroundColor: 'violet',
    '&:hover': {
      backgroundColor: 'blue'
    }
  },
  title: {
    textDecoration: 'underline',
    marginBottom: 20
  }
})

const styles = {
  btn:{
    fontSize:60,
    backgroundColor:'violet',
    '&:hover': {
      backgroundColor: 'blue'
    }
  },
  title: {
    textDecoration: 'underline',
    marginBottom: 20
  }
}

export default function Create() {
  //// get styles
  const classes = useStyles()

  return (
    <Container>
      {/* Material UI Tutorial #2 - Typography */}
      <Typography
        variant="h1"
        color="primary"
        align="center"
      >
        Create a New Note
      </Typography>
      <Typography
        color="secondary"
      >
       Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi quos et corrupti quibusdam, recusandae cupiditate laudantium perferendis commodi facilis aliquam pariatur consectetur voluptatem dolorem praesentium aliquid consequuntur reiciendis accusantium dolor!
      </Typography>

      <Typography variant="h6" color="textSecondary" component="h2" gutterBottom>
        Create a New Note
      </Typography>

      {/* Material UI Tutorial #3 - Buttons */}
      <Button type="submit">Submit</Button>
      <Button type="submit" color="secondary" variant="outlined">Submit</Button>

      <ButtonGroup color="secondary" variant="contained">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>

      <Button
        type="submit"
        color="secondary"
        variant="contained"
        disableElevation  //// remove drop shadow
        onClick={() => console.log("You clicked me")}
      >
        Submit
      </Button>

      {/* Material UI Tutorial #4 - Icons */}
      <AcUnitOutlinedIcon/>
      <AcUnitOutlinedIcon color="secondary" fontSize="large" />
      <AcUnitOutlinedIcon color="secondary" fontSize="small" />
      <AcUnitOutlinedIcon color="action" fontSize="small" />
      <AcUnitOutlinedIcon color="error" fontSize="small" />
      <AcUnitOutlinedIcon color="disabled" fontSize="small" />

      <Button
        type="submit"
        color="secondary"
        variant="contained"
        disableElevation  //// remove drop shadow
        onClick={() => console.log("You clicked me")}
        startIcon={<SendIcon/>}
        endIcon={<KeyboardArrowRightIcon/>}
      >
        Submit
      </Button>

      {/* Material UI Tutorial #5 - makeStyles Hook (Custom CSS) */}
      <Button
        type="submit"
        color="secondary"
        variant="contained"
        disableElevation  //// remove drop shadow
        onClick={() => console.log("You clicked me")}
        startIcon={<SendIcon/>}
        endIcon={<KeyboardArrowRightIcon/>}
        className={classes.btn}   //// CANNOT USE THIS ANYMORE, CAN USE sx prop
      >
        Submit
      </Button>

      <Button
        type="submit"
        color="secondary"
        variant="contained"
        disableElevation  //// remove drop shadow
        onClick={() => console.log("You clicked me")}
        startIcon={<SendIcon/>}
        endIcon={<KeyboardArrowRightIcon/>}
        sx={styles.btn}  //// sx prop
      >
        Submit
      </Button>

      <Typography variant="h6" color="textSecondary" component="h2" gutterBottom sx={styles.title}>
        Create a New Note
      </Typography>

      {/* Material UI Tutorial #6 - Custom Themes */}
      
    </Container>
  )
}

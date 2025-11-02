import React from 'react'
import Typography from '@mui/material/core/Typography'
// import { Typography } from '@mui/material'  //// slightly less performant

export default function Create() {
  return (
    <div>
      {/* <Typography
      variant="h1"
      color="primary"
      align="center"
      >
        Create a New Note
      </Typography> */}
      <Typography
        color="secondary"
      >
       Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi quos et corrupti quibusdam, recusandae cupiditate laudantium perferendis commodi facilis aliquam pariatur consectetur voluptatem dolorem praesentium aliquid consequuntur reiciendis accusantium dolor!
      </Typography>

      <Typography variant="h6" color="textSecondary" component="h2" gutterBottom>
        Create a New Note
      </Typography>
    </div>
  )
}

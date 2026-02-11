import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const Example = () => {
    var[val,setVal]=useState()
    var[home,setOut]=useState()
    const Home=()=>{
        setOut("Home")
    }
    const About=()=>{
        setOut("About Us")
    }
    const Contact=()=>{
        setOut("Contact")
    }
  return (
    <div style={{marginLeft:'40%',marginTop:'15%'}}>
      <Typography variant='h3'>Welcome to {home}</Typography>
      <Button variant='contained' color='secondary' onClick={Home}>Home</Button> &nbsp;&nbsp;
      <Button variant='contained' color='success' onClick={About}>About Us</Button> &nbsp;&nbsp;
      <Button variant='contained' color='error' onClick={Contact}>Contact</Button> &nbsp;&nbsp;
    </div>
  )
}

export default Example

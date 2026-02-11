import { Button, Typography } from '@mui/material'
import React, { useState } from 'react'

const StateBasic = () => {
    var name ='Sanmaya'
    var car ='Ciaz'
    // useState hook
    var[varname,functionname] = useState("myVariable")
    var[myCar,setMyCar] =useState("Ciaz")
    const changeName = ()=> {
        setMyCar("Benz")
    }
  return (
    <div style={{marginTop:"2%",marginLeft:"40%"}}>
      <Typography variant='h3'>Welcome {myCar} </Typography>
      <Button variant='contained' onClick={changeName}>Change</Button>
    </div>
  )
}

export default StateBasic

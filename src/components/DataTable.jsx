import { Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const DataTable = () => {
  var mca=[
    {name:"Sanmaya",place :"Kannur",rn:1},
    {name:"Naufiya",place :"Aluva",rn:2},
    {name:"Gowri",place :"ERK",rn:3}
  ]
  return (
    <div>
      <TableContainer>
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Place</TableCell>
                    <TableCell>Rollno</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
              {mca.map((val,i)=>{
                return(
                  <TableRow>
                    <TableCell>{val.name}</TableCell>
                    <TableCell>{val.place}</TableCell>
                    <TableCell>{val.rn}</TableCell>
                  </TableRow>
                )
              })}

            </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default DataTable

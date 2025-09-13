import React from 'react'
import MainLayout from '../layout/mainLayout'
import { useParams } from 'react-router-dom'

const MedicineDetail = () => {

  const {id} = useParams()  
  return (
    <MainLayout>
    <div>
      MedicineDetail
    </div>
    <div>
        Medicine ID: {id}
    </div>
</MainLayout>
  )
}

export default MedicineDetail

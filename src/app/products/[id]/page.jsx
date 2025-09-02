import React from 'react'

export default async function ProductDetails({params}) {
    let {id} = await params;
        console.log(id);


    
  return (
    <div>
      ProductDetails
    </div>
  )
}

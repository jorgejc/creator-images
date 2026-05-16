import React from 'react'

export default function Image({image}) {
  return (
    <img 
      src={image.url} 
      className="img-fluid" 
      alt="" 
    />
  )
}

import React from 'react'
import Image from './Image'

export default function Images({error, images}) {
  return (
    <div>
    {
        error ?
        <div className="alert alert-danger" role="alert">
            ¡Ha ocurrido un error!
        </div>:
        <div>
            {
                images.map(image => {
                    return (
                        <Image
                            key={image.url}
                            image={image}
                        />
                    )
                })
            }
        </div>
    }
    </div>
  )
}

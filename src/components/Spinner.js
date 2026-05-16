import React from 'react'

export default function Spinner({loading}) {
  return (
    <>
        {loading && 
            (<div className="text-center">
            <div className="spinner-grow" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <div className="spinner-grow" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <div className="spinner-grow" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>)
        }

    </>

  )
}

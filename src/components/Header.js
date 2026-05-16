import React from 'react'

export default function Header({title}) {
  return (
<nav className="navbar bg-light">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">
      <img 
            src="/favicon.ico" 
            alt="Logo" 
            width="30" 
            height="24" 
            className="d-inline-block align-text-top"
        />
      {title}
    </a>
  </div>
</nav>
  )
}

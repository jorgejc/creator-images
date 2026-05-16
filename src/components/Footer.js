import React from 'react'

export default function Footer({year}) {
  return (
    <footer className="footer mt-auto py-3 bg-light">
    <div className="container">
        <span className="text-muted">
            IU Digital &copy; {year} - Powered by OpenAI
        </span>
    </div>
    </footer>
  )
}

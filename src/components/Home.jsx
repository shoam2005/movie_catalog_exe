import React from 'react'
import { Link } from 'react-router'

export default function Home() {
  return (
    <div>
        <h1>welcome to movie catalog!</h1>
        <Link to="/movies">to watch all movies</Link>

      
    </div>
  )
}

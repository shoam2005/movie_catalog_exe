import React from 'react'
import { Link, useSearchParams } from "react-router";
import { movies } from "../data/movies";



export default function Movies() {

  return (
    <div>
      <h2>all movies</h2>
      <ul>
        {movies.map((movie)=>(
            <li key={movie.id}>
                <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
            </li>
        )
        )}
      </ul>
    </div>
  )
}

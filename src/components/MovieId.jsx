import React from 'react'
import { movies } from '../data/movies';
import { useNavigate,useParams } from 'react-router';

export default function MovieId() {
    const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) {
    return (
      <div>
        <p>movie not found</p>
        <button type="button" onClick={() => navigate(-1)}>
          back
        </button>
      </div>
    );}
  return (
    <div>
        <h2>{movie.title}</h2>
      <p>year: {movie.year}</p>
      <p>genre: {movie.genre}</p>
      <button type="button" onClick={() => navigate(-1)}>
        back
      </button>
      
    </div>
  )
}

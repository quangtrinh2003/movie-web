"use server";

import axios from "axios";

export async function fetchPopularMovies(page = 1) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchTopRatedMovies() {
  return await axios
    .get(
      "https://api.themoviedb.org/3/movie/top_rated?api_key=4f85134e0e3de33d9af45eb9596b5735",
    )
    .then((res) => res.data.results);
}

export async function fetchTrendingTV(page = 1) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/tv/popular?page=${page}&api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchTopRatedTV() {
  return await axios
    .get(
      "https://api.themoviedb.org/3/tv/top_rated?api_key=4f85134e0e3de33d9af45eb9596b5735",
    )
    .then((res) => res.data.results);
}

export async function fetchAllMovieVideos(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/movie/${id}/videos?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchAllTVVideos(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/tv/${id}/videos?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchSearchMoviesAndTV(type, query, page = 1) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/search/${type}?page=${page}&query=${query}&api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchSimiliarMovies(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/movie/${id}/similar?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchSimiliarTV(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/tv/${id}/similar?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.results);
}

export async function fetchMovieDetail(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/movie/${id}?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data);
}

export async function fetchTVDetail(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/tv/${id}?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data);
}

export async function fetchMovieCasts(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.cast);
}

export async function fetchTVCasts(id) {
  return await axios
    .get(
      `https://api.themoviedb.org/3/tv/${id}/credits?api_key=4f85134e0e3de33d9af45eb9596b5735`,
    )
    .then((res) => res.data.cast);
}

"use client";

import { useEffect, useState } from "react";
import {
  fetchAllMovieVideos,
  fetchAllTVVideos,
  fetchMovieCasts,
  fetchMovieDetail,
  fetchTVCasts,
  fetchTVDetail,
} from "@/utils/fetchAPI";
import styles from "@/styles/cssModule.module.css";

export default function Detail({ id, path }) {
  const [data, setData] = useState([]);
  const [castsData, setCastsData] = useState([]);
  const [videosData, setVideosData] = useState([]);
  useEffect(() => {
    (async () => {
      if (path === "movie") {
        const results = await fetchMovieDetail(id);
        const castsResults = await fetchMovieCasts(id);
        const videosResults = await fetchAllMovieVideos(id);
        setData(results);
        setCastsData(
          castsResults.length > 5 ? castsResults.slice(0, 5) : castsResults,
        );
        setVideosData(videosResults);
      } else {
        const results = await fetchTVDetail(id);
        const castsResults = await fetchTVCasts(id);
        const videosResults = await fetchAllTVVideos(id);
        setData(results);
        setCastsData(
          castsResults.length > 5 ? castsResults.slice(0, 5) : castsResults,
        );
        setVideosData(videosResults);
      }
    })();
  }, []);

  return (
    <div>
      <div className={"w-[100vw] h-[100vh]"}>
        <div>
          <div
            className={`w-[100vw] h-[50vh] bg-cover top-[0] ${styles.bgImg}`}
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${data["backdrop_path"]})`,
            }}
          >
            <div
              className={
                "flex gap-[2rem] justify-start items-start pt-[7rem] pl-[5rem]"
              }
            >
              <img
                src={
                  data["poster_path"]
                    ? `https://image.tmdb.org/t/p/w500${data["poster_path"]}`
                    : "https://upload.wikimedia.org/wikipedia/commons/4/49/A_black_image.jpg"
                }
                alt={"Image"}
                className={"w-[22rem] rounded-3xl"}
              />
              <div className={"flex flex-col gap-[1rem]"}>
                <h2 className={"font-bold text-[5rem] text-white"}>
                  {data["original_title"]
                    ? data["original_title"]
                    : data["original_name"]}
                </h2>
                <div className={"flex gap-[1rem]"}>
                  {data["genres"]?.map((e, i) => (
                    <div
                      key={i}
                      className={
                        "text-white px-[1rem] bg-black  border-[1.5px] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
                      }
                    >
                      {e["name"]}
                    </div>
                  ))}
                </div>
                <p className={"text-white text-[1rem] font-bold pr-[5rem]"}>
                  {data["overview"]}
                </p>
                <div>
                  <p className={"text-white text-[1.5rem] font-bold"}> Casts</p>
                  <div className={"flex gap-[1rem]"}>
                    {castsData.map((e, i) => (
                      <div key={i}>
                        <img
                          alt={"Casts"}
                          src={`https://image.tmdb.org/t/p/w500${e["profile_path"]}`}
                          className={"w-[6rem] rounded-3xl"}
                        />
                        <p className={"text-white text-[1rem]"}>{e["name"]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={"pl-[5rem] mt-[2rem]"}>
        {videosData.map((e, i) => (
          <div key={i}>
            <p className={"text-white text-[2rem]"}>{e["name"]}</p>
            <iframe
              className={"w-[90vw] h-[90vh]"}
              src={`https://www.youtube.com/embed/${e["key"]}`}
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}

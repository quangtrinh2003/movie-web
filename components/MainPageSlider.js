"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { useEffect, useState } from "react";
import { fetchAllMovieVideos, fetchPopularMovies } from "@/utils/fetchAPI";
import styles from "@/styles/cssModule.module.css";
import { hoverIn, hoverOut } from "@/utils/stylingUtils";
import "swiper/css";
import Link from "next/link";

async function showVideoPlayer(id) {
  const el = document.querySelector(".video-player");
  const iframe = document.querySelector("iframe");
  // const root = document.querySelector(".root");
  // root.style.filter = "brightness(50%)";
  // el.style.filter = "brightness(100%)";
  el.style.display = "inline";
  el.style.position = "fixed";
  const data = await fetchAllMovieVideos(id);
  iframe.setAttribute("src", `https://www.youtube.com/embed/${data[0].key}`);
}

function closeVideoPlayer() {
  const iframe = document.querySelector("iframe");
  // const root = document.querySelector(".root");
  const el = document.querySelector(".video-player");
  iframe.setAttribute("src", "");
  // root.style.filter = "brightness(100%)";
  el.style.display = "none";
}

export default function MainPageSlider() {
  const [data, setData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const results = await fetchPopularMovies();
      setData(results.slice(0, 5));
      // console.log(results);
    }
    fetchData();
  }, []);

  return (
    <div>
      <div
        className={
          "video-player hidden z-[2] top-[50%] left-[50%] translate-[-50%] bg-[black] w-[60rem] h-[70vh] p-[1.2rem]"
        }
      >
        <button
          className={"text-white text-[1rem] absolute top-[0] right-[1%]"}
          onClick={closeVideoPlayer}
        >
          X
        </button>
        <iframe className={"w-full h-full"}></iframe>
      </div>
      <Swiper
        slidesPerView={1}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {data.map((e, i) => (
          <SwiperSlide
            className={`bg-cover ${styles.bgImg}`}
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${e["backdrop_path"]})`,
            }}
            key={i}
          >
            <div
              className={
                "h-[100vh] text-white flex justify-around items-center mt-[3rem]"
              }
            >
              <div className={"w-[60%] flex flex-col gap-[1rem]"}>
                <h2 className={"font-bold text-[5rem]"}>
                  {e["original_title"]}
                </h2>
                <p className={"font-medium text-white text-[1.2rem]"}>
                  {e["overview"]}
                </p>
                <div className={"flex gap-[1rem] text-white text-[1.5rem]"}>
                  <Link
                    className={
                      "p-[1rem] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px] bg-[red]"
                    }
                    href={`/movie/${e["id"]}`}
                  >
                    Watch now
                  </Link>
                  <button
                    className={
                      "border-2 px-[2rem] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
                    }
                    onMouseOver={hoverIn}
                    onMouseOut={hoverOut}
                    onClick={() => showVideoPlayer(e["id"])}
                  >
                    Watch trailer
                  </button>
                </div>
              </div>
              <div>
                <img
                  src={`https://image.tmdb.org/t/p/w500${e["poster_path"]}`}
                  alt={"Image"}
                  className={"w-[25rem] rounded-3xl"}
                ></img>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

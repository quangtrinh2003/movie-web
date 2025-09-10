"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { hoverIn, hoverOut } from "@/utils/stylingUtils";
import { useEffect, useState } from "react";
import {
  fetchPopularMovies, fetchSimiliarMovies, fetchSimiliarTV,
  fetchTopRatedMovies,
  fetchTopRatedTV,
  fetchTrendingTV
} from "@/utils/fetchAPI";
import Banner from "@/components/Banner";
import "swiper/css";
import Link from "next/link";

export default function MiniSlider({ title, url, id }) {
  const [data, setData] = useState([]);
  useEffect(() => {
    switch (title) {
      case "Trending Movies":
        (async () => {
          const results = await fetchPopularMovies();
          setData(results);
        })();
        break;
      case "Top Rated Movies":
        (async () => {
          const results = await fetchTopRatedMovies();
          setData(results);
        })();
        break;
      case "Trending TV":
        (async () => {
          const results = await fetchTrendingTV();
          setData(results);
        })();
        break;
      case "Top Rated TV":
        (async () => {
          const results = await fetchTopRatedTV();
          setData(results);
        })();
        break;
      case "Similiar":
        (async () => {
          const results = await fetchSimiliarMovies(id);
          setData(results);
        })()
        break;
      case "Similiar TV":
        (async () => {
          const results = await fetchSimiliarTV(id);
          setData(results);
        })()
        break;
    }
  }, []);

  return (
    <div>
      <div className={"my-[2rem]"}>
        <div
          className={
            "text-white px-[2rem] flex flex-row items-center justify-between"
          }
        >
          <span className={"text-[1.5rem] font-bold"}>{title}</span>
          {url ? <Link
            className={
              "text-[1rem] px-[1.5rem] font-bold border-1 rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
            }
            onMouseOver={hoverIn}
            onMouseOut={hoverOut}
            href={url}
          >
            View More
          </Link> : ""}
        </div>
      </div>
      <Swiper
        slidesPerView={6}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {data.map((e, i) => (
          <SwiperSlide key={i}>
            <Banner e={e} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

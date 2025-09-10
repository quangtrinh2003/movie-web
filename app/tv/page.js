"use client";

import styles from "@/styles/cssModule.module.css";
import { useEffect, useState } from "react";
import {
  fetchPopularMovies,
  fetchSearchMoviesAndTV,
  fetchTrendingTV,
} from "@/utils/fetchAPI";
import Banner from "@/components/Banner";
import { hoverIn, hoverOut } from "@/utils/stylingUtils";

export default function TVPage() {
  const [isSearch, setIsSearch] = useState(false);
  const [data, setData] = useState([]);
  const [pageNumber, setPageNumber] = useState(2);
  const [inputValue, setInputValue] = useState("");
  useEffect(() => {
    (async () => {
      const results = await fetchTrendingTV();
      setData(results);
    })();
  }, []);

  async function fetchNextPage() {
    const data = await fetchTrendingTV(pageNumber);
    setPageNumber((prevNumber) => prevNumber + 1);
    setData((prevData) => [...prevData, ...data]);
  }

  async function fetchSearchNextPage() {
    const data = await fetchSearchMoviesAndTV("tv", inputValue, pageNumber);
    setPageNumber((prevNumber) => prevNumber + 1);
    setData((prevData) => [...prevData, ...data]);
  }

  async function fetchSearch() {
    const data = await fetchSearchMoviesAndTV("tv", inputValue);
    setData(data);
  }

  return (
    <div>
      <div
        className={`w-[100vw] h-[10rem] ${styles.whiteToGrey} flex justify-center items-center text-white font-bold`}
      >
        <h1 className={"text-[2rem]"}>Movies</h1>
      </div>
      <div
        className={
          "flex h-[2.5rem] w-[25rem] bg-[grey] my-[4rem] ml-[5rem] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px] pl-[1rem]"
        }
      >
        <input
          className={"h-[100%] w-[100%] focus:outline-none"}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
        />
        <button
          className={
            "h-[100%] w-[7rem] text-white font-bold bg-[red] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
          }
          onClick={async (e) => {
            e.preventDefault();
            setIsSearch(true);
            await fetchSearch();
          }}
        >
          Search
        </button>
      </div>
      <div className={"grid grid-cols-6 gap-x-5 gap-y-5"}>
        {data.map((e, i) => (
          <Banner e={e} key={i} />
        ))}
      </div>
      <div className={"text-white text-[1.5rem] mt-[2rem] flex justify-center"}>
        <button
          className={
            "border-2 px-[2rem] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
          }
          onMouseOver={hoverIn}
          onMouseOut={hoverOut}
          onClick={async () => {
            if (isSearch) {
              await fetchSearchNextPage();
            } else {
              await fetchNextPage();
            }
          }}
        >
          Watch more
        </button>
      </div>
    </div>
  );
}

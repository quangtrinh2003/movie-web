"use client";

import MainPageSlider from "@/components/MainPageSlider";
import MiniSlider from "@/components/MiniSlider";

export default function Home() {
  return (
    <div>
      <MainPageSlider />
      <MiniSlider title="Trending Movies" url="/movie" />
      <MiniSlider title="Top Rated Movies" url="/movie" />
      <MiniSlider title="Trending TV" url="tv" />
      <MiniSlider title="Top Rated TV" url="tv" />
    </div>
  );
}

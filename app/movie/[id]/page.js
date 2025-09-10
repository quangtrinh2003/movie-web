"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import MiniSlider from "@/components/MiniSlider";
import Detail from "@/components/Detail";

export default function MovieDetailPage() {
  const { id } = useParams();
  useEffect(() => {
    console.log(id);
  });

  return (
    <div>
      <Detail id={id} path="movie" />
      <MiniSlider title="Similiar" id={id} />
    </div>
  );
}

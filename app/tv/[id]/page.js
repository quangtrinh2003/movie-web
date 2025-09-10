"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import MiniSlider from "@/components/MiniSlider";
import Detail from "@/components/Detail";

export default function TVDetailPage() {
  const { id } = useParams();
  useEffect(() => {
    console.log(id);
  });

  return (
    <div>
      <Detail id={id} path="tv" />
      <MiniSlider title="Similiar TV" id={id} />
    </div>
  );
}

"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <div
      className={
        "w-[100vw] h-[70vh] mt-[5rem] text-white flex flex-col justify-center items-center"
      }
      style={{
        backgroundImage:
          "url(https://calm-cendol-f3d19f.netlify.app/assets/footer-bg-e4b3ddb4.jpg)",
      }}
    >
      <Link href="/" className={"flex items-start mt-[1.5rem]"}>
        <img
          src="/tmovie-55621206.png"
          alt="Logo"
          className={"mr-4 w-8 md:w-12"}
        ></img>
        <h1
          className={"text-[2.5rem] font-semibold"}
          onMouseOver={(e) => {
            e.target.style.color = "red";
          }}
          onMouseOut={(e) => {
            e.target.style.color = "white";
          }}
        >
          theMovies
        </h1>
      </Link>
      <div
        className={
          "grid grid-cols-3 gap-x-20 gap-y-5 text-[1.5rem] font-bold mt-[2rem]"
        }
        onMouseOver={(e) => {
          if (e.target.className === "link") {
            e.target.style.color = "red";
          }
        }}
        onMouseOut={(e) => {
          if (e.target.className === "link") {
            e.target.style.color = "white";
          }
        }}
      >
        <div className={"link"}>Home</div>
        <div className={"link"}>Live</div>
        <div className={"link"}>You must watch</div>
        <div className={"link"}>Contact us</div>
        <div className={"link"}>FAQ</div>
        <div className={"link"}>Recent release</div>
        <div className={"link"}>Term of services</div>
        <div className={"link"}>Premium</div>
        <div className={"link"}>Top IMDB</div>
        <div className={"link"}>About us</div>
        <div className={"link"}></div>
        <div className={"link"}>Privacy policy</div>
      </div>
    </div>
  );
}

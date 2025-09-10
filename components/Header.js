"use client";
import Link from "next/link";
import styles from "@/styles/cssModule.module.css";

export default function Header() {
  return (
    <div
      className={
        "flex w-full p-[1rem] top-0 fixed justify-center items-center z-[999]  text-white"
      }
    >
      <div className={"flex w-full justify-between items-center"}>
        <Link href="/" className={"flex items-center"}>
          <img
            src="/tmovie-55621206.png"
            alt="Logo"
            className={"mr-4 w-8 md:w-12"}
          ></img>
          <h1 className={`text-[2.5rem] font-semibold ${styles.colorRed}`}>
            theMovies
          </h1>
        </Link>

        <div className={"flex text-[2rem] font-semibold gap-[2rem]"}>
          <div className={`${styles.navItem} ${styles.colorRed}`}>
            <Link href="/">Home</Link>
          </div>
          <div className={`${styles.navItem} ${styles.colorRed}`}>
            <Link href="/movie">Movies</Link>
          </div>
          <div className={`${styles.navItem} ${styles.colorRed}`}>
            <Link href="/tv">TV Series</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

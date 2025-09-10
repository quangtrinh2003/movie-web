import Link from "next/link";

export default function Banner({ e }) {
  return (
    <Link
      className={"flex flex-col items-start mx-[1.5rem]"}
      href={e["original_title"] ? `/movie/${e["id"]}` : `/tv/${e["id"]}`}
    >
      <div className={"relative h-[20rem] flex group"}>
        <img
          src={
            e["poster_path"]
              ? `https://image.tmdb.org/t/p/w500${e["poster_path"]}`
              : "https://upload.wikimedia.org/wikipedia/commons/4/49/A_black_image.jpg"
          }
          alt={"Logo"}
          className={
            "rounded-3xl h-[100%] brightness-[100%] group-hover:brightness-[50%]"
          }
        />
        <div
          className={
            "play-button absolute top-[50%] left-[50%] translate-[-50%] hidden group-hover:block"
          }
        >
          <button
            className={
              "flex items-center justify-center w-[7rem] h-[3rem] text-white text-[2rem] bg-[red] rounded-bl-[9999px] rounded-br-[9999px] rounded-tl-[9999px] rounded-tr-[9999px]"
            }
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 16 16"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
            </svg>
          </button>
        </div>
      </div>
      <div>
        <h3
          className={"text-white text-[1.2rem]"}
          onMouseOver={(e) => {
            e.target.style.color = "red";
          }}
          onMouseOut={(e) => {
            e.target.style.color = "white";
          }}
        >
          {e["original_title"] ? e["original_title"] : e["original_name"]}
        </h3>
      </div>
    </Link>
  );
}

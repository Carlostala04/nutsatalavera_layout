import { useId } from "react";

export default function Fitness(props) {
  const id = useId();
  return (
    <svg
      fill={"#FFF"}
      width={"1em"}
      height={"1em"}
      viewBox={"0 0 15 15"}
      id={id + "-1"}
      xmlns={"http://www.w3.org/2000/svg"}
      style={{ color: "rgb(255, 255, 255)" }}
      stroke={"#FFF"}
      aria-hidden={"true"}
      focusable={"false"}
      className="icon"
      {...props}
    >
      <g id={id + "-2"} strokeWidth={"0"} />
      <g id={id + "-3"} strokeLinecap={"round"} strokeLinejoin={"round"} />
      <g id={id + "-4"}>
        <path
          id={id + "-5"}
          d={
            "M14.5,7V8h-1v2h-1v1H11V8H4v3H2.5V10h-1V8H.5V7h1V5h1V4H4V7h7V4h1.5V5h1V7Z"
          }
        />
      </g>
    </svg>
  );
}

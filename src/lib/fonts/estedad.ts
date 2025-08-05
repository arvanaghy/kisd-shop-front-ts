import localFont from "next/font/local";

export const estedad = localFont({
  src: [
    {
      path: "../../assets/fonts/estedad/Estedad-Light.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/estedad/Estedad-Medium.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/estedad/Estedad-Medium.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-estedad",
  display: "swap",
});

import localFont from "next/font/local";

export const vazir = localFont({
  src: [
    {
      path: "../../assets/fonts/vazir/Vazir.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/vazir/Vazir-Bold.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
});

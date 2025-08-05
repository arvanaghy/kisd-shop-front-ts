import localFont from "next/font/local";

export const yekan = localFont({
  src: [
    {
      path: "../../assets/fonts/yekan/Yekan-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/yekan/Yekan-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../assets/fonts/yekan/Yekan-Bold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/yekan/Yekan-Fat.woff",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../assets/fonts/yekan/Yekan-Heavy.woff",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-yekan",
  display: "swap",
});

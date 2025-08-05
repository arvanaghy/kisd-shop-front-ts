interface PageMetadata {
  title: string;
  description: string;
}

export const METADATA: Record<string, PageMetadata> = {
  home: {
    title: "صفحه اصلی - کیدزشاپ ۱۱۰",
    description: "خوش آمدید به فروشگاه آنلاین کیدزشاپ ۱۱۰",
  },
  products: {
    title: "محصولات - کیدزشاپ ۱۱۰",
    description: "گشت‌وگذار در محصولات با کیفیت کیدزشاپ",
  },
  cart: {
    title: "سبد خرید - کیدزشاپ ۱۱۰",
    description: "مدیریت سبد خرید خود در کیدزشاپ",
  },
  notFound: {
    title: "صفحه مورد نظر یافت نشد - کیدزشاپ ۱۱۰",
    description: "صفحه مورد نظر یافت نشد",
  }
};

export const getMetadata = (page: string): Metadata => ({
  title: METADATA[page]?.title || "کیدزشاپ ۱۱۰",
  description: METADATA[page]?.description || "فروشگاه آنلاین لباس کودک و نوجوان",
});
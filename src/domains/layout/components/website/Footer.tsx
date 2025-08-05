import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faAddressBook,
    faBoxesPacking,
    faCertificate,
    faCircleInfo,
    faEnvelope,
    faList,
    faLocationDot,
    faPhoneVolume,
} from "@fortawesome/free-solid-svg-icons";
import { toPersianDigits } from "@/shared/utils/numeralHelpers";
import {
    faInstagram,
    faTelegram,
    faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
    return (
        <footer dir="rtl" className="w-full px-8 py-4 md:py-6 font-semibold font-estedad-medium text-gray-700  rounded-b-xl  bg-gray-100 ">
            <div className="my-2 md:my-3 border-b-2 border-gray-300"></div>
            <div className="grid grid-cols-12 items-start justify-around gap-2 md:gap-6 lg:py-2">
                <div className="col-span-12 md:col-span-6 w-full md:p-3 space-y-2 md:space-y-6">
                    <p
                        className="font-EstedadExtraBold font-bold text-sm lg:text-base
          xl:text-lg
          py-5
          text-gray-700
          tracking-wide
          "
                    >
                        پشتیبانی {toPersianDigits(9)} تا {toPersianDigits(17)} در ایتا و
                        تلگرام
                    </p>
                    <div className="flex items-center justify-start gap-3 ">
                        <FontAwesomeIcon
                            icon={faLocationDot}
                            className="text-lg md:text-3xl "
                        />
                        <p className=" leading-relaxed tracking-widest text-xs lg:text-sm xl:text-base 2xl:text-lg">
                            {/* {companyInfo?.Address ||
                                    "تبریز،شهرک ارم، منطقه ۷، دوبانده، جنب بیمه ما"} */}
                        </p>
                    </div>
                    <div className="flex items-center justify-start gap-3 ">
                        <FontAwesomeIcon
                            icon={faPhoneVolume}
                            className="text-base md:text-2xl -scale-x-100 "
                        />
                        <p className=" leading-relaxed tracking-widest text-xs lg:text-sm xl:text-base 2xl:text-lg">
                            {/* {companyInfo?.Phone || "۰۹۱۴۹۲۷۶۵۹۰"} */}
                        </p>
                    </div>
                    <div className="flex items-center justify-start gap-3 ">
                        <FontAwesomeIcon
                            icon={faEnvelope}
                            className="text-lg md:text-3xl "
                        />
                        <p className=" leading-relaxed tracking-widest text-xs lg:text-sm xl:text-base 2xl:text-lg">
                            {/* {companyInfo?.Email || "info@kidsshop۱۱۰.ir"} */}
                        </p>
                    </div>
                    <div className="flex items-center justify-start gap-6 ">
                        <Link
                            href='#'
                            // href={`${companyInfo?.WhatsApp ||
                            //     "https://api.whatsapp.com/send?phone=989149276590&text=kidsshop_website"
                            //     }`}
                            target="_blank"
                            className="hover:text-green-600 transition-all duration-300 ease-in-out"
                        >
                            <FontAwesomeIcon
                                icon={faWhatsapp}
                                className="text-3xl md:text-4xl xl:text-5xl 2xl:text-4xl"
                            />
                        </Link>
                        <Link
                            href='#'

                            // href={`${companyInfo?.Telegram || "https://t.me/kids_shop۱۱۰"}`}
                            target="_blank"
                            className="hover:text-green-600 transition-all duration-300 ease-in-out"
                        >
                            <FontAwesomeIcon
                                icon={faTelegram}
                                className="text-2xl md:text-3xl xl:text-4xl 2xl:text-3xl"
                            />
                        </Link>
                        <Link
                            href='#'

                            // href={`${companyInfo?.Instagram || "https://t.me/kids_shop۱۱۰"}`}
                            target="_blank"
                            className="hover:text-green-600 transition-all duration-300 ease-in-out"
                        >
                            <FontAwesomeIcon
                                icon={faInstagram}
                                className="text-2xl md:text-3xl xl:text-4xl 2xl:text-3xl"
                            />
                        </Link>
                    </div>
                </div>

                <div className="col-span-12 md:col-span-6 w-full p-3 space-y-6">
                    <h3 className="text-sm lg:text-lg 2xl:text-2xl font-EstedadExtraBold">
                        دسترسی سریع
                    </h3>
                    <Link
                        href="/offered-products"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faCertificate}
                            className="text-base md:text-2xl group-hover:text-green-700 duration-300 transition-all ease-in-out"
                        />
                        <div
                            className=" text-sm xl:text-base 2xl:text-lg
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            محصولات ویژه کیدزشاپ
                        </div>
                    </Link>
                    <Link
                        href="/best-selling-products"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faBoxesPacking}
                            className="text-base md:text-2xl group-hover:text-green-700 duration-300 transition-all ease-in-out"
                        />
                        <div
                            className="text-sm xl:text-base 2xl:text-lg
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            پرفروشترین محصولات کیدزشاپ
                        </div>
                    </Link>
                    <Link
                        href="/categories"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faList}
                            className="text-2xl
                            group-hover:text-green-700
duration-300 transition-all ease-in-out
              "
                        />
                        <div
                            className="text-sm xl:text-base 2xl:text-lg
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            دسته بندی محصولات
                        </div>
                    </Link>

                    <Link
                        href="/faq"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faCircleInfo}
                            className="text-base md:text-2xl
                            group-hover:text-green-700
duration-300 transition-all ease-in-out
              "
                        />
                        <div
                            className="text-sm xl:text-base 2xl:text-lg
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            پرسش و پاسخ سوالات پرتکرار
                        </div>
                    </Link>
                    <Link
                        href="/about-us"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faCircleInfo}
                            className="text-base md:text-2xl
                            group-hover:text-green-700
duration-300 transition-all ease-in-out
              "
                        />
                        <div
                            className="text-sm xl:text-base 2xl:text-lg
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            درباره ما
                        </div>
                    </Link>
                    <Link
                        href="/contact-us"
                        className="flex flex-row items-center font-EstedadMedium  gap-4 text-gray-600 group"
                    >
                        <FontAwesomeIcon
                            icon={faAddressBook}
                            className="text-base md:text-2xl
                            group-hover:text-green-700
duration-300 transition-all ease-in-out
              "
                        />
                        <div
                            className="text-sm xl:text-lg 
              group-hover:text-green-700
              group-hover:-translate-x-2
              duration-300 transition-all ease-in-out"
                        >
                            تماس با ما
                        </div>
                    </Link>
                </div>
            </div>
            <div className="my-1 md:my-3 border-b-2 border-gray-300"></div>
            <div className="grid grid-cols-12 items-start justify-around gap-2 md:gap-6 py-2 lg:py-4">
                <div className="col-span-12 md:col-span-8 w-full space-y-6 ">
                    <h2 className="text-base xl:text-xl 2xl:text-3xl 2xl:py-10 font-EstedadExtraBold">
                        فروشگاه لباس کودک و نوجوان کیدزشاپ ۱۱۰
                    </h2>
                    <p className="flex text-xs xl:text-base leading-relaxed tracking-wide  ">
                        {/* {companyInfo?.Comment || ""} */}
                    </p>
                </div>
                <div className="col-span-12 md:col-span-4 w-full md:space-y-6 flex flex-row items-center justify-center ">
                    <img src="/images/samandehi.png" className="w-1/2 h-full" alt="" />
                    <img src="/images/enamad-1.png" className="w-1/2 h-full" alt="" />
                </div>
            </div>
        </footer>
    )
}
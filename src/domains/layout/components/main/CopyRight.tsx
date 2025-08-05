import Link from "next/link";

export default function CopyRight() {
    return (
        <div dir="rtl" className="w-full text-xs xl:text-base 2xl:text-2xl text-center leading-relaxed font-estedad-medium text-gray-800 flex flex-col md:flex-row items-center justify-center bg-gray-300 py-2 lg:py-4 xl:py-6 gap-x-2 rounded-t-lg">
            تمامی حقوق برای سایت کیدزشاپ محفوظ است!
            <div className="flex flex-row justify-center items-center gap-5">
                <p>تیم طراحی و توسعه</p>
                <Link
                    href="https://hesmasoft.ir"
                    target="_blank"
                    className="block text-blue-600 hover:text-blue-800 text-xs xl:text-base 2xl:text-2xl
            hover:-translate-x-2 font-estedad-bold
            transition-all duration-300 ease-in-out"
                >
                    حسما سافت
                </Link>
            </div>
        </div>
    )
}
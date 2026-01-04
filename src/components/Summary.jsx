import SummaryChart from "./charts/SummryChart";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";
import Details from "../components/config/details.json";
export default function Summary() {
  return (
    <section className="relative my-3 border pt-5 h-full bg-white/50 backdrop-blur-sm  rounded-2xl shadow-lg   sm:p-2 ">
     <div>

      <h3 className="text-2xl p-5  w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)]  leading-snug ">
        جمع‌بندی محله {Details.alley.name}
        <ClipboardCheck size={28} />
      </h3>
      <p className="lg:leading-loose  font-modam px-5  text-justify text-base mb-6  ">
        محله میرزاکوچک‌خان با موقعیت مرکزی و دسترسی مستقیم به خیابان‌های اصلی،
        ارتباطی سریع با دیگر نقاط شهر دارد. این محله قدیمی از دهه ۵۰ شکل گرفته و
        امروز با ترکیب کوچه‌های سنتی و آپارتمان‌های نوساز، در مسیر نوسازی قرار
        گرفته است. وجود خانه‌های فرسوده، پروژه‌های در حال ساخت و خدمات متنوع، آن
        را به بستری مناسب برای سرمایه‌گذاری کم‌ریسک تبدیل کرده است. حاشیه‌های
        تجاری، دسترسی به خدمات آموزشی و نزدیکی به پارک‌های بزرگ، کیفیت زندگی
        مطلوبی فراهم کرده‌اند. امنیت، روابط اجتماعی قوی و معابر مناسب، این محله
        را گزینه‌ای جذاب برای سکونت و توسعه کرده است.
      </p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="col-span-2 md:col-span-1"
      >
        <SummaryChart />
      </motion.div>
    </section>
  );
}

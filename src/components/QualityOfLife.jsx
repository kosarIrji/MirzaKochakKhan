/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import QualityOfLifeChart from "../components/charts/QualityOfLifeChart";
import { Heart } from "lucide-react";
import Details from "../components/config/details.json";
import Accordion from "../components/ui/Accordion";

export default function QualityOfLife() {
   const data = [
    [92, 99, 96, 88, 88, 88], //dehkhoda
    [88, 86, 100, 91, 78, 83], //bolvar
    [89, 80, 60, 84, 81, 85], //seyedi
    [96, 99, 75, 98, 68, 73], //17شهریور
    [86, 94, 70, 95, 88, 73], //میرزاکوچکخان
    [50, 94, 35, 40, 30, 40], //shahidbeheshti
    [87, 98, 30, 90, 63, 38], //jajarmi
    [83, 90, 81, 73, 75, 73], //hoseinymasoom
    [86, 88, 50, 88, 76, 48], //shariati ];
    [88, 90, 46, 89,82,30], //dochenar
    [80, 81, 42, 80, 69, 52], //chamran
    [94, 85, 84, 88, 93, 90], //artesh
    [96, 94, 96, 89, 84, 59], //bsij
    [96, 90, 75, 91, 88, 80], //jomhori
    [85, 82, 90, 82, 92, 90], //کوی معلم
    [82, 80, 50, 89, 77, 72], //mosala
  ];
  //   4  "سرزندگی اجتماعی",
  //    2 "دسترسی به خدمات شهری",
  //  6   "فضای سبز و آرامش",
  //   3  "امنیت",
  //    5 "کیفیت کالبدی محله",
  // 1 ترافیک

  const names = [
    "دهخدا",
    "بلوار",
    "سیدی",
    "17شهریور",
    "میرزاکوچک خان",
    "شهید بهشتی",
    "جاجرمی",
    "حسینی معصوم",
    "شریعتی",
    "دوچنار",
    "چمران",
    "ارتش",
    "بسیج",
    "جمهوری",
    "کوی معلم",
    "مصلی",
  ];
  return (
    <section className="">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-3 mt-3">
        {/* Box for text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative border bg-white/50 backdrop-blur-md rounded-2xl shadow-md p-5  col-span-2 lg:col-span-1  h-[100%]"
        >
          <h3 className="text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)]  leading-snug ">
            کیفیت زندگی محله {Details.alley.name}
            <Heart size={28} />
          </h3>
          <p className="lg:leading-loose  font-modam  text-justify text-base mb-6  ">
          </p>
            <Accordion
              title=" 🔐  امنیت"
              content= "•	گشت شبانه نیروی انتظامی  _ روشنایی مناسب معابر _ حضور و تردد مداوم مردم _ پنجره‌های رو به خیابان _ نبود فضاهای خلوت و زمین‌های خالی _ نزدیکی به کلانتری"
              defaultOpen={false}
            />
            <Accordion
              title="	 🏪  دسترسی به خدمات  "
          content="•	دسترسی آسان به بازار مرکزی شهر  _ مجاورت با مراکز خرید، خدمات روزمره و مغازه‌ها _ نزدیکی به مراکز آموزشی و سالن آزادی _ دسترسی به حمل‌ونقل عمومی _ عدم وجود پارک در محله "
              defaultOpen={false}
            />{" "}
            <Accordion
              title=" 🌱 فضای سبز و آرامش  "
        content="•	نبود فضای سبز عمومی وسیع یا پارک محلی _  درختکاری در معابر و وجود باغچه‌های محلی _ سایه‌اندازی مناسب در بخش‌هایی از محله _ آسایش اقلیمی نسبتاً مطلوب"
              defaultOpen={false}
            />{" "}
            <Accordion
              title=" 	🤝  سرزندگی اجتماعی "
             content={"•	حضور ساکنان قدیمی با روابط همسایگی مناسب  _ تعامل روزمره بین همسایگان _ وجود حسینیه و نقش آن در تقویت تعاملات اجتماعی _ نبود فضاهای عمومی خاص برای تجمع و تعامل اجتماعی_ حضور مردم در طول معابر اصلی(بازار)"}
              defaultOpen={false}
            />{" "}
            <Accordion
              title=" 🏡 کیفیت کالبدی محله "
              content="•	وضعیت مناسب معابر پیاده و سواره _ نظافت و پاکیزگی قابل قبول _ محوطه‌آرایی و المان‌های شهری در معابر اصلی_  وجود ساختمان‌های غیرقابل سکونت در برخی نقاط  _ نوسازی در بافت محله _ زمین بایر محدود "
               defaultOpen={false}
            />{" "}
            <Accordion
              title="
              🚦 ترافیک  "
              content="•	خیابان میرزا کوچک‌خان به‌عنوان معبر کلیدی با نقش کاهنده ترافیک _عرض مناسب معابر و کیفیت قابل قبول شبکه دسترسی _ نزدیکی به خیابان‌های پرترافیک (طالقانی و ۱۷ شهریور)_ وجود پارکینگ‌"
              defaultOpen={false}
            />
        </motion.div>

        {/* Box for chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="col-span-2 lg:col-span-1  h-full"
        >
          <QualityOfLifeChart dataValues={data} names={names} />
        </motion.div>
      </div>
    </section>
  );
}

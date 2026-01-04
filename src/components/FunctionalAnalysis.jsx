import FunctionalPieChart from "./charts/FunctionalPieChart";
import MapFunctionalAnalysis from "./MapFunctionalAnalysis";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import Details from "../components/config/details.json";
import Accordion from "./ui/Accordion";
import { FaBuilding } from "react-icons/fa";




export default function FunctionalAnalysis() {
  return (
    <motion.div
      className="grid w-full lg-grid-cols-3 mt-3  lg:mb-5 gap-3"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* ستون 1: متن و نمودار */}
      <div className="lg:col-span-2 col-span-3  border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm p-5   text-xl w-full">
        <h3 className="text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
          ویژگی ها عملکردی
          {Details.alley.name}
          <span>
            <Layers size={28} />
          </span>
        </h3>
        <p className="md:leading-loose  whitespace-pre-line lg:leading-loose font-modam  text-justify text-base  ">
          میرزاکوچک‌خان{" "}
          <strong className="text-red-800">محله‌ای غالبا مسکونی</strong>، موقعیت
          مرکزی{" "}
          <strong className="text-yellow-800">
            در مجاورت با خیابان‌های اصلی{" "}
          </strong>
          و <strong className="text-green-800">دسترسی مناسب به خدمات</strong>{" "}
          است. ترکیب متعادلی از کاربری‌های آموزشی، مذهبی، ورزشی و خدمات روزمره
          مانند نانوایی، میوه‌فروشی و سوپرمارکت، در کنار فعالیت تجاری در حاشیه
          محله، محیطی زنده و کارآمد ایجاد کرده است.
          <br />{" "}
          <strong className="text-blue-800">
            بخش‌های داخلی محله عمدتاً مسکونی و آرام هستند، در حالی که حاشیه محله
            شامل مغازه‌ها و کاربری‌های تجاری است.
          </strong>
          <br />
          خیابان میرزا با ترکیب کاربری تجاری و مسکونی ؛ زمینه‌ساز شکل‌گیری
          فعالیت‌های تجاری درون‌محله‌ای شده است.
          <Accordion
            title={
              <span className="font-bold flex gap-2  text-base text-[var(--sidebar)]">
                <FaBuilding size={22} className="text-[var(--sidebar)]" />
                کاربری های شاخص :
              </span>
            }
            content={
              <span>
                از نظر خدمات، این محله دارای
                <strong className="text-blue-700">
                  {" "}
                  مهدکودک، مدارس ابتدایی و دبیرستان{" "}
                </strong>
                است که نیازهای آموزشی خانواده‌ها را تأمین می‌کند. همچنین مجموعه{" "}
                <strong className="bg-gray-300"> ورزشی آزادی</strong>،{" "}
                <strong className="bg-blue-300">پارکینگ</strong> عمومی و
                <strong className="bg-red-600">آتش‌نشانی </strong> برای رفاه و
                ایمنی ساکنان در دسترس است.
                <br /> اگرچه{" "}
                <strong className="text-red-800">
                  مسجد در محله وجود ندارد
                </strong>
                ، حسینیه ابوالفضلی‌ها بخشی از نیازهای مذهبی و فرهنگی ساکنان را
                پوشش می‌دهد.{" "}
                <strong className="text-red-800">
                  فضای سبز و درمانگاه نیز در داخل محله دیده نمی‌شود
                </strong>
                ، اما{" "}
                <strong className="bg-gray-300">
                  نزدیکی به پارک‌های بزرگ شهری
                </strong>{" "}
                مانند پارک شهر و پارک میرزا، و نیز{" "}
                <strong className="bg-gray-300">مجاورت با مراکز درمانی</strong>{" "}
                اطراف، این کمبودها را تا حد زیادی جبران کرده است.
                <br />
              </span>
            }
          />
          محله میرزاکوچکخان به دلیل
          <strong className="text-amber-700">
            {" "}
            موقعیت مکانی مطلوب{" "}
          </strong> و{" "}
          <strong className="text-blue-700"> ارتباط با محله‌های مجاور</strong>،
          کمبود برخی کاربری‌ها را پوشش داده و عملکرد محله را متعادل کرده
          است.{" "}
        </p>
      </div>
      <div className="col-span-3 lg:col-span-1 border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm pl-5 pr-5 pt-5   text-xl w-full">
        <FunctionalPieChart />
      </div>

      {/* ستون 2 و 3: نقشه */}
      <motion.div
        className="col-span-3 shadow-md rounded-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <MapFunctionalAnalysis />
      </motion.div>
    </motion.div>
  );
}

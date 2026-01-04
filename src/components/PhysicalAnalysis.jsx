import MapAnalysis from "./MapAnalysis";

import FloorChartSelector from "../components/charts/FloorChartSelector";
import GhedmatChartSelector from "../components/charts/GhedmatChartSelector";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { useState } from "react";
import { FaCity, FaLightbulb, FaBuilding } from "react-icons/fa";

function PhysicalAnalysis() {
  const [selectedComponent, setSelectedComponent] = useState("ghemat");
  const [chartType, setChartType] = useState("bar");
  return (
    <section className="w-full  ">
      <motion.div
        className=" "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="col-span-1 lg:grid grid-cols-6 lg:gap-4 md:col-span-1 h-full ">
          <div className="border col-span-4 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg pb-6 sm:px-4 md:px-4 p-5 mt-3 ">
            <h3 className="text-2xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
              میرزا کوچک‌خان؛ محله‌ای میان سنت و نوسازی
              <span className="">
                {" "}
                <FaCity size={28} />
              </span>
            </h3>
            <div className=" md:leading-loose  whitespace-pre-line lg:leading-loose   text-justify text-base ">
              <p className="font-modam text-base md:leading-loose lg:leading-loos text-gray-800 ">
                محله میرزاکوچک‌خان از بافت قدیمی و نسبتا نامنظم برخوردار است و
                کوچه‌های باریک و بن‌بست‌ در محله ، نشان‌دهنده قدمت محله است. در
                سال‌های اخیر، روند نوسازی با ساخت ساختمان‌های چندطبقه و استفاده
                بهینه از زمین، سرعت گرفته و شکل کالبدی محله را دگرگون کرده است.
              </p>
            </div>
            {/* باکس ۲: واقعیت آماری */}
            <div className="bg-white/40 border-r-4 border-[var(--sidebar)] shadow-md mb-2 mt-2 p-2">
              <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800   ">
                <span className="font-bold flex gap-1 text-base text-[var(--sidebar)]">
                  <FaBuilding size={22} className="text-[var(--sidebar)]" />
                  فرصت‌های نوسازی و وضعیت ساختمان‌ها
                </span>
                در حال حاضر،{" "}
                <strong className="bg-yellow-300"> ۶۱ ساختمان نوساز </strong>و
                <strong className="bg-green-300"> ۲۴ پروژه در حال ساخت</strong>{" "}
                در محله وجود دارد که اغلب چندطبقه و با تراکم بالا ساخته میشوند ؛
                که نشان دهنده تمایل سازندگان به <strong>استفاده حداکثری</strong>{" "}
                از زمین به دلیل ارزش بالای محله است .{" "}
                <strong className="bg-green-300">وجود تنها۴زمین بایر </strong> و{" "}
                <strong className="bg-green-300">حدود ۱۴ ملک غیرقابل</strong>{" "}
                سکونت، فرصت‌های محدود اما هدفمند جهت ساخت‌وساز هستند.{" "}
                <strong className="bg-red-300">
                  حدود ۱۹۰ خانه‌ی قدیمی و ویلایی
                </strong>{" "}
                هنوز در بافت باقی مانده‌اند؛ املاکی که
                <strong className="bg-red-300"> در آستانه فرسودگی</strong> قرار
                دارند و پتانسیل بالایی برای بازسازی دارند.
              </p>
            </div>

            <p className="font-modam text-base md:leading-loose text-center lg:leading-loose text-gray-800 ">
              <strong>
                {" "}
                " میرزا کوچک‌خان اکنون در حال گذار از بافتی سنتی به محله‌ای
                متراکم‌تر و مدرن‌تر قرار دارد "
              </strong>
            </p>
            {/* باکس ۳: نکته کلیدی */}
            <div className="bg-white/40  border-r-4 border-green-500 shadow-md mt-2 p-2 ">
              <span className="flex gap-2 text-green-600">
                <FaLightbulb size={22} className="text-green-600" />
                <span className="font-bold text-base"> نکته کلیدی:</span>
                <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800 ">
                  تضاد میان معماری قدیمی و جدید، سبب از بین رفتن هماهنگی بصری و
                  ساختاری محله شده است.
                </p>
              </span>
            </div>
          </div>

          <motion.div
            className="flex- flex-col gap-3 border col-span-2  bg-white/50 backdrop-blur-md rounded-2xl shadow-lg mt-3  sm:px-4 md:px-4 "
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* دکمه‌ها و سلکت نوع نمودار */}
            <div className="flex flex-row justify-between gap-2 lg:max-w-[660px] mx-auto  px-4 sm:px-6 md:px-10 mt-5">
              {/* دکمه‌ها - در یک طرف */}
              <div className="flex gap-1 w-full ">
                {[
                  { label: "قدمت", value: "ghemat" },
                  { label: "طبقات", value: "tabaghat" },
                ].map((btn) => (
                  <Button
                    key={btn.value}
                    onClick={() => setSelectedComponent(btn.value)}
                    variant={
                      selectedComponent === btn.value ? "default" : "outline"
                    }
                    className="w-30 text-sm sm:text-base"
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>

              {/* سلکت - در سمت دیگر */}
              <div className="w-full grid  justify-end">
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className=" h-10 px-1 py-1 rounded-xl   self-end text-sm sm:text-base font-medium text-white bg-[var(--text)] hover:bg-[var(--sidebar)] transition"
                >
                  <option value="bar">نمودار میله‌ای</option>
                  <option value="line">نمودار خطی</option>
                  <option value="pie">نمودار دایره‌ای</option>
                </select>
              </div>
            </div>

            {/* نمایش نمودار انتخاب‌شده */}
            <div className="w-full lg:max-w-[600px] mx-auto ">
              {selectedComponent === "tabaghat" && (
                <FloorChartSelector chartType={chartType} />
              )}

              {selectedComponent === "ghemat" && (
                <GhedmatChartSelector chartType={chartType} />
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="col-span-1 md:col-span-2 shadow-md mt-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MapAnalysis />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PhysicalAnalysis;

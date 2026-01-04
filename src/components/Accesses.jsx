/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import AccsessesArzeMabar from "../components/charts/AccessesArzeMabar";
import AccsessesKyfiatMabar from "../components/charts/AccsessesKyfiatMabar";
import MapStreet from "./MapStreet";
import { Map } from "lucide-react";
import { Button } from "../components/ui/Button";
import Details from "../components/config/details.json";
import { useState } from "react";
import Accordion from "./ui/Accordion";

export default function Accesses() {
  const [selectedComponent, setSelectedComponent] = useState("key");

  return (
    <section className="w-full mt-3">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {/* باکس توضیحات */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-3 bg-white/50 backdrop-blur-md "
        >
          <h3 className="text-2xl    w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug">
            دسترسی و کیفیت معابر
            {Details.alley.name}{" "}
            <span>
              <Map size={28} />
            </span>
          </h3>
          <p className="md:leading-loose lg:leading-loose font-modam  text-justify text-base  ">
            محله میرزا کوچک‌خان از دسترسی بسیار خوبی در شبکه معابر شهری بجنورد
            برخوردار است. این محله از طریق خیابان‌های مهم به نقاط مختلف شهر متصل
            می‌شود، هرچند در ساعات اوج، برخی از این مسیرها با ترافیک سنگین مواجه
            هستند. شبکه معابر داخلی عرض مناسبی دارد و به‌طور کلی از اتصال و
            پیوستگی قابل‌قبولی برخوردار است. <br />
            <strong className="bg-gray-300">میانگین کیفیت معابر</strong> این
            محله <strong className="bg-gray-300"> ۳۹ از ۵۰ </strong>است که
            نشان‌دهنده وضعیت بسیار خوب مسیرهای حرکتی است.
          </p>
          <Accordion
            title={
              <span
                className="text-base font-bold bg-text-right text-yellow-700"
                style={{ fontFamily: "Modam" }}
              >
                {" "}
                معابر اصلی :
              </span>
            }
            content={
              <ul>
                <li>▪ (غرب) 17 شهریور جنوبی</li>
                <li>▪ (جنوب) بلوار امام خمینی شرقی</li>
                <li>▪ (شمال) طالقانی شرقی</li>
                <li>▪ (شرق) خیابان استقلال</li>
              </ul>
            }
          />
          <Accordion
            title={
              <span
                className="text-base font-bold bg-text-right text-green-700"
                style={{ fontFamily: "Modam" }}
              >
                {" "}
                تقاطع‌های مهم:
              </span>
            }
            content={
              <ul>
                <li>▪ چهاراه 17شهریور</li>
                <li>▪ چهاراه باسکول</li>
                <li>▪ چهاراه پارک شهر</li>
                <li>▪ چهاراه استقلال</li>
              </ul>
            }
          />
          <Accordion
            title={
              <span
                className="text-base font-bold bg-text-right text-blue-700"
                style={{ fontFamily: "Modam" }}
              >
                {" "}
                نکته تحلیلی _ پیاده‌روی و حمل‌ونقل عمومی:
              </span>
            }
            content={
              <ul>
                <li>
                  شرایط برای پیاده‌روی در سطح محله مناسب است و دسترسی به
                  ایستگاه‌های حمل‌ونقل عمومی نیز از وضعیت خوبی برخوردار است.
                </li>
              </ul>
            }
          />
          <Accordion
            title={
              <span
                className="text-base font-bold bg-text-right text-orange-700"
                style={{ fontFamily: "Modam" }}
              >
                {" "}
                معبر مهم _ خیابان میرزا کوچک‌خان:
              </span>
            }
            content={
              <ul>
                <li>
                  خیابان میرزا کوچک‌خان با حاشیه سبز مناسب و عملکرد ارتباطی
                  مؤثر، یکی از ورودی‌های اصلی محله به شمار می‌رود. فعالیت‌های
                  تجاری نیز در آن به صورت مححدود وجود دارد .
                </li>
              </ul>
            }
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-2 lg:leading-loose bg-white/50 backdrop-blur-md "
        >
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            {[
              { label: "عرض معبر", value: "arze" },
              { label: "کیفیت معبر", value: "key" },
            ].map((btn) => (
              <Button
                key={btn.value}
                onClick={() => setSelectedComponent(btn.value)}
                variant={
                  selectedComponent === btn.value ? "default" : "outline"
                }
                className="w-28 text-sm"
              >
                {btn.label}
              </Button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedComponent === "arze" && (
              <motion.div
                key="arze"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesArzeMabar />
              </motion.div>
            )}

            {selectedComponent === "key" && (
              <motion.div
                key="key"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesKyfiatMabar />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* نقشه - کل عرض پایین */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 rounded-xl shadow-sm min-h-[600px] lg:h-full"
        >
          <MapStreet />
        </motion.div>
      </div>
    </section>
  );
}

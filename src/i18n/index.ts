import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import tg from "./tg.json";

i18n.use(initReactI18next).init({
  lng: localStorage.getItem("lang") || "ru",
  resources: {
    en: { translation: en },
    tg: { translation: tg },
  },
});

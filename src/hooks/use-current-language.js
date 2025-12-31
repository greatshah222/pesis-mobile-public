import {useTranslation} from "react-i18next";

export const useCurrentLanguage = () => {
  const {i18n} = useTranslation();

  let languageId;

  if (i18n?.language === "en") {
    languageId = "en_US";
  } else {
    languageId = "fi_FI";
  }

  return {languageId};
};

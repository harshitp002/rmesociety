"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "en" | "hi";

const messages: Record<Locale, Record<string, string>> = {
  en: {},
  hi: {
    "Home": "होम",
    "Highlights": "मुख्य बातें",
    "Photo viewer": "तस्वीर दर्शक",
    "Close": "बंद करें",
    "About Us": "हमारे बारे में",
    "Programs": "कार्यक्रम",
    "Gallery": "गैलरी",
    "Events": "कार्यक्रम",
    "Contact Us": "संपर्क करें",
    "Contact": "संपर्क",
    "Donate Now": "अभी दान करें",
    "Work with us": "हमारे साथ काम करें",
    "Volunteer with us": "स्वयंसेवक बनें",
    "Quick Links": "त्वरित लिंक",
    "Our Programs": "हमारे कार्यक्रम",
    "Get In Touch": "संपर्क जानकारी",
    "Subscribe To Our Newsletter": "हमारे समाचार-पत्र की सदस्यता लें",
    "Stay Connected With RME Society And Our Initiatives": "RME सोसाइटी और हमारी पहलों से जुड़े रहें",
    "Enter Email": "ईमेल दर्ज करें",
    "Email address": "ईमेल पता",
    "Subscribe": "सदस्यता लें",
    "Newsletter signup is not connected yet.": "न्यूज़लेटर सदस्यता अभी उपलब्ध नहीं है।",
    "Copyright ©": "कॉपीराइट ©",
    "All Rights Reserved.": "सर्वाधिकार सुरक्षित।",
    "Ram Manohar Educational & Samudai Bal Vikas Society (RME) was registered in New Delhi in 1998. Its programmes support education, village water, health, skills and community rights.": "राम मनोहर एजुकेशनल एवं सामुदायिक बाल विकास सोसाइटी (RME) का पंजीकरण 1998 में नई दिल्ली में हुआ था। इसके कार्यक्रम शिक्षा, ग्रामीण जल, स्वास्थ्य, कौशल और सामुदायिक अधिकारों को समर्थन देते हैं।",
    "Terms & Conditions": "नियम और शर्तें",
    "Privacy Policy": "गोपनीयता नीति",
    "Cookie Settings": "कुकी सेटिंग्स",
    "Women’s leadership": "महिला नेतृत्व",
    "Women attending a leadership development training": "नेतृत्व प्रशिक्षण में भाग लेती महिलाएँ",
    "Participants at a women’s leadership development programme": "महिला नेतृत्व कार्यक्रम में भाग लेती प्रतिभागी",
    "Women taking part in a community awareness meeting": "सामुदायिक जागरूकता बैठक में भाग लेती महिलाएँ",
    "Community members and guests at an RME event": "RME के कार्यक्रम में समुदाय के सदस्य और अतिथि",
    "Leadership begins with opportunity.": "अवसर से नेतृत्व की शुरुआत होती है।",
    "RME’s Nai Roshni camps connected women in East and South-East Delhi with rights, health, girls’ education and public schemes.": "RME के नई रोशनी शिविरों ने पूर्वी और दक्षिण-पूर्वी दिल्ली की महिलाओं को अधिकारों, स्वास्थ्य, बालिका शिक्षा और सरकारी योजनाओं की जानकारी से जोड़ा।",
    "Learning and confidence": "शिक्षा और आत्मविश्वास",
    "When women learn, communities grow stronger.": "महिलाओं के सीखने से समुदाय सशक्त होते हैं।",
    "In 2017–18, 300 women took part in six-day leadership camps covering health, rights, education, and digital and financial literacy.": "2017–18 में 300 महिलाओं ने छह दिवसीय नेतृत्व शिविरों में भाग लिया, जिनमें स्वास्थ्य, अधिकार, शिक्षा और डिजिटल व वित्तीय साक्षरता शामिल थे।",
    "Awareness and rights": "जागरूकता और अधिकार",
    "Awareness is stronger when it reaches the community.": "समुदाय तक पहुँची जागरूकता अधिक प्रभावी होती है।",
    "RME’s community sessions share practical information on health, water safety, road safety and civic participation.": "RME के सामुदायिक सत्र स्वास्थ्य, जल सुरक्षा, सड़क सुरक्षा और नागरिक भागीदारी से जुड़ी उपयोगी जानकारी साझा करते हैं।",
    "Community-led action": "समुदाय के नेतृत्व में पहल",
    "Local relationships build lasting progress.": "स्थानीय सहयोग से स्थायी प्रगति होती है।",
    "Since 1998, RME has worked alongside communities to support education, water, health and skills initiatives.": "1998 से RME शिक्षा, जल, स्वास्थ्य और कौशल विकास की पहलों में समुदायों के साथ मिलकर काम कर रहा है।",
    "Get to know us": "हमें जानें",
    "Education Support": "शिक्षा सहायता",
    "Village drinking water": "गाँवों में पेयजल",
    "Health camps": "स्वास्थ्य शिविर",
    "Community events": "सामुदायिक आयोजन",
    "Open menu": "मेनू खोलें",
    "Close menu": "मेनू बंद करें",
    "Switch to Hindi": "हिंदी में बदलें",
    "Switch to English": "अंग्रेज़ी में बदलें",
    "Our programs": "हमारे कार्यक्रम",
    "Explore our programs and the work behind each one. Choose a name below to read more about it.": "हमारे कार्यक्रमों और उनसे जुड़े कार्यों को जानें। अधिक जानकारी के लिए नीचे किसी कार्यक्रम का चयन करें।",
    "Previous program": "पिछला कार्यक्रम",
    "Next program": "अगला कार्यक्रम",
    "Play slideshow": "स्लाइडशो चलाएँ",
    "Pause slideshow": "स्लाइडशो रोकें",
    "Jal Jeevan Mission Awareness": "जल जीवन मिशन जागरूकता",
    "Since 2021, RME has supported village planning, training and monitoring with the Jal Jeevan Mission in 600 Gram Panchayats across Baghpat and Bijnor.": "2021 से RME ने बागपत और बिजनौर की 600 ग्राम पंचायतों में जल जीवन मिशन के अंतर्गत ग्राम योजना, प्रशिक्षण और निगरानी में सहयोग दिया है।",
    "Nukkad Natak": "नुक्कड़ नाटक",
    "Using street theatre to share important community messages.": "महत्वपूर्ण सामुदायिक संदेश साझा करने के लिए नुक्कड़ नाटक।",
    "Library": "पुस्तकालय",
    "RME has operated community libraries in Badarpur and Sangam Vihar with the Department of Art & Culture, Government of Delhi.": "RME ने दिल्ली सरकार के कला एवं संस्कृति विभाग के सहयोग से बदरपुर और संगम विहार में सामुदायिक पुस्तकालय संचालित किए हैं।",
    "Computer Training": "कंप्यूटर प्रशिक्षण",
    "Hands-on computer classes in Badarpur helped local learners build practical digital skills, with an eight-computer teaching facility at BIW Colony.": "बदरपुर में व्यावहारिक कंप्यूटर कक्षाओं से स्थानीय विद्यार्थियों ने डिजिटल कौशल सीखे। BIW कॉलोनी केंद्र में आठ कंप्यूटरों की सुविधा है।",
    "SDMC(CSD)": "कौशल विकास एवं सिलाई प्रशिक्षण",
    "Vocational training in Badarpur connected women with sewing machines and practical cutting-and-tailoring instruction through a municipal partnership.": "बदरपुर में नगर निगम की साझेदारी से महिलाओं को सिलाई मशीनों और कटिंग व सिलाई के व्यावहारिक प्रशिक्षण से जोड़ा गया।",
    "Aadabi Kidmat": "अदबी ख़िदमत",
    "Minority awareness activities and Urdu-language seminars brought community information and cultural expression together in Delhi.": "दिल्ली में अल्पसंख्यक जागरूकता गतिविधियों और उर्दू भाषा के सेमिनारों के माध्यम से सामुदायिक जानकारी और सांस्कृतिक अभिव्यक्ति को साथ लाया गया।",
    "Awareness": "जागरूकता",
    "Community health, road safety and water-awareness sessions brought practical information to village residents and people on the move.": "स्वास्थ्य, सड़क सुरक्षा और जल-जागरूकता सत्रों के माध्यम से गाँव के निवासियों और यात्रियों तक उपयोगी जानकारी पहुँचाई गई।",
    "Nai Roshani": "नई रोशनी",
    "Six-day leadership camps in East and South-East Delhi covered rights, public schemes, health, girls’ education and digital and financial literacy.": "पूर्वी और दक्षिण-पूर्वी दिल्ली में छह दिवसीय नेतृत्व शिविरों में अधिकार, सरकारी योजनाएँ, स्वास्थ्य, बालिका शिक्षा और डिजिटल व वित्तीय साक्षरता शामिल थे।",
    "Previous photo": "पिछली तस्वीर",
    "Next photo": "अगली तस्वीर",
    "Close photo viewer": "तस्वीर बंद करें",
    "Our work in pictures": "तस्वीरों में हमारा काम",
    "Classrooms, village meetings and community drives from Delhi and Uttar Pradesh.": "दिल्ली और उत्तर प्रदेश की कक्षाओं, ग्राम बैठकों और सामुदायिक पहलों की झलक।",
    "Education": "शिक्षा",
    "Skills training": "कौशल प्रशिक्षण",
    "Women’s meetings": "महिलाओं की बैठकें",
    "Plantation drives": "वृक्षारोपण अभियान",
    "Open photo: Education": "तस्वीर खोलें: शिक्षा",
    "Open photo: Village drinking water": "तस्वीर खोलें: गाँवों में पेयजल",
    "Open photo: Skills training": "तस्वीर खोलें: कौशल प्रशिक्षण",
    "Open photo: Health camps": "तस्वीर खोलें: स्वास्थ्य शिविर",
    "Open photo: Women’s meetings": "तस्वीर खोलें: महिलाओं की बैठकें",
    "Open photo: Plantation drives": "तस्वीर खोलें: वृक्षारोपण अभियान",
    "Our sponsors": "हमारे प्रायोजक",
    "With thanks to the organisations that support our work with communities.": "समुदायों के साथ हमारे कार्य में सहयोग देने वाले संगठनों के प्रति आभार।",
    "Department of Art and Culture, Government of Delhi": "कला एवं संस्कृति विभाग, दिल्ली सरकार",
    "Directorate of Technical Education & Training": "तकनीकी शिक्षा एवं प्रशिक्षण निदेशालय",
    "Delhi Social Welfare Board": "दिल्ली समाज कल्याण बोर्ड",
    "Rotary Club of Delhi": "रोटरी क्लब ऑफ दिल्ली",
    "South East District-3010": "दक्षिण पूर्व जिला-3010",
    "Driving change in Delhi and Uttar Pradesh": "दिल्ली और उत्तर प्रदेश में बदलाव की पहल",
    "Water, education, skills and health programmes, worked out with local communities.": "स्थानीय समुदायों के साथ मिलकर जल, शिक्षा, कौशल और स्वास्थ्य कार्यक्रम।",
    "Show all of India": "पूरा भारत देखें",
    "Zoom in": "ज़ूम करें",
    "Map of India showing RME programme locations": "RME कार्यक्रम स्थलों का भारत का नक्शा",
    "Gram Panchayats in Jal Jeevan Mission": "जल जीवन मिशन में ग्राम पंचायतें",
    "programme locations": "कार्यक्रम स्थल",
    "regions: Delhi and Uttar Pradesh": "क्षेत्र: दिल्ली और उत्तर प्रदेश",
    "Primary classes, library, computer and vocational training": "प्राथमिक कक्षाएँ, पुस्तकालय, कंप्यूटर और व्यावसायिक प्रशिक्षण",
    "Community library": "सामुदायिक पुस्तकालय",
    "Jal Jeevan Mission in 80 Gram Panchayats, health awareness": "80 ग्राम पंचायतों में जल जीवन मिशन और स्वास्थ्य जागरूकता",
    "Jal Jeevan Mission in 520 Gram Panchayats, health awareness": "520 ग्राम पंचायतों में जल जीवन मिशन और स्वास्थ्य जागरूकता",
    "Eye screening for truck drivers": "ट्रक चालकों की आँखों की जाँच",
    "Road safety advocacy": "सड़क सुरक्षा जागरूकता",
    "Skills classes for SC, ST and OBC learners": "SC, ST और OBC विद्यार्थियों के लिए कौशल कक्षाएँ",
    "National Career Service Centre coaching": "राष्ट्रीय करियर सेवा केंद्र की कोचिंग",
    "Nai Roshni camps also ran in East and South-East Delhi, and minority awareness events in Delhi. RME is registered to operate across India.": "नई रोशनी शिविर पूर्वी और दक्षिण-पूर्वी दिल्ली में भी आयोजित हुए, साथ ही दिल्ली में अल्पसंख्यक जागरूकता कार्यक्रम हुए। RME पूरे भारत में कार्य करने के लिए पंजीकृत है।",
    "Become A Volunteer?": "स्वयंसेवक बनें",
    "Make Donation To Us?": "हमें दान दें",
    "Contact Now": "अभी संपर्क करें",
    "We Give Child A Gift Of A Education": "हम बच्चों को शिक्षा का उपहार देते हैं",
    "Helping Each Other Can Make": "एक-दूसरे की मदद से हम दुनिया को",
    "World": "बेहतर",
    "Better": "बना सकते हैं",
    "Volunteering Offers Opportunities To Develop New Skills And Gain Valuable Experience. This Can Include Leadership, Communication, Project Management, And Teamwork Skills.": "स्वयंसेवा से नए कौशल सीखने और मूल्यवान अनुभव प्राप्त करने के अवसर मिलते हैं। इसमें नेतृत्व, संवाद, परियोजना प्रबंधन और टीमवर्क जैसे कौशल शामिल हैं।",
    "600 Gram Panchayats are covered across Baghpat and Bijnor.": "बागपत और बिजनौर की 600 ग्राम पंचायतों में कार्य किया गया है।",
    "Jal Jeevan Mission work supports village water planning and testing.": "जल जीवन मिशन का कार्य गाँवों में जल योजना और परीक्षण में सहयोग देता है।",
    "19 projects connect education, skills, health and community rights.": "19 परियोजनाएँ शिक्षा, कौशल, स्वास्थ्य और सामुदायिक अधिकारों को जोड़ती हैं।",
    "Start Helping Them": "सहयोग की शुरुआत करें",
    "Volunteer locally and share your skills with education, water and community programmes.": "स्थानीय स्तर पर स्वयंसेवा करें और शिक्षा, जल व सामुदायिक कार्यक्रमों में अपने कौशल साझा करें।",
    "Make Donations": "दान करें",
    "Support practical initiatives that strengthen learning, livelihoods and essential community services.": "शिक्षा, आजीविका और आवश्यक सामुदायिक सेवाओं को सशक्त करने वाली पहलों में सहयोग दें।",
    "We give donations to": "हम ज़रूरतमंदों को दान देते हैं",
    "poor people": "ज़रूरतमंद लोगों",
    "More About Us": "हमारे बारे में और जानें",
    "Phone": "फ़ोन",
    "Your support helps communities shape their future": "आपका सहयोग समुदायों को अपना भविष्य सँवारने में मदद करता है",
    "RME works with communities through education, village water, vocational skills, health awareness and leadership programmes. The 2026 organisational profile records work across Delhi and Uttar Pradesh.": "RME समुदायों के साथ शिक्षा, ग्रामीण जल, व्यावसायिक कौशल, स्वास्थ्य जागरूकता और नेतृत्व कार्यक्रमों पर काम करता है। 2026 की संगठनात्मक प्रोफ़ाइल में दिल्ली और उत्तर प्रदेश में किए गए कार्यों का विवरण है।",
    "Our mission": "हमारा मिशन",
    "Our vision": "हमारी परिकल्पना",
    "Excellence": "उत्कृष्टता",
    "Strengthen the position and well-being of underserved communities": "वंचित समुदायों की स्थिति और कल्याण को सशक्त बनाना",
    "Bring education, health and livelihoods together": "शिक्षा, स्वास्थ्य और आजीविका को साथ लेकर काम करना",
    "Work with women, children, small and marginal farmers, and other vulnerable groups": "महिलाओं, बच्चों, छोटे और सीमांत किसानों तथा अन्य संवेदनशील समूहों के साथ काम करना",
    "Communities help shape decisions about shared services": "साझा सेवाओं से जुड़े निर्णयों में समुदाय भागीदारी करते हैं",
    "Residents take part through women’s meetings, school sessions and village forums": "महिलाओं की बैठकों, स्कूल सत्रों और ग्राम सभाओं के माध्यम से निवासी भाग लेते हैं",
    "Local priorities guide programmes in Delhi and Uttar Pradesh": "दिल्ली और उत्तर प्रदेश में कार्यक्रम स्थानीय प्राथमिकताओं के अनुसार तय होते हैं",
    "Identify needs through village mapping and household visits": "ग्राम मानचित्रण और घर-घर जाकर ज़रूरतों की पहचान करना",
    "Discuss priorities with women and students": "महिलाओं और विद्यार्थियों के साथ प्राथमिकताओं पर चर्चा करना",
    "Decide through Gram Sabhas and village committees": "ग्राम सभाओं और ग्राम समितियों के माध्यम से निर्णय लेना",
    "Support our work": "हमारे कार्य में सहयोग दें",
    "Delhi": "दिल्ली",
    "Uttar Pradesh": "उत्तर प्रदेश",
    "Badarpur, Delhi": "बदरपुर, दिल्ली",
    "Sangam Vihar, Delhi": "संगम विहार, दिल्ली",
  },
};

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const savedLocale = window.localStorage.getItem("rme-locale");
    if (savedLocale === "en" || savedLocale === "hi") setLocaleState(savedLocale);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    window.localStorage.setItem("rme-locale", nextLocale);
    setLocaleState(nextLocale);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (text) => messages[locale][text] ?? text,
    }),
    [locale, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}

const translations = {
  en: {
    "main-title": "Ministry of Health & Family Welfare",
    "sub-title": "Government of India",
    "banner-text": "Ensuring Health, Well-Being and Care for All Citizens",
    "about-title": "About the Ministry",
    "about-text": [
      "The Ministry of Health & Family Welfare is the apex authority responsible for formulation of health policies, planning, implementation, and monitoring of health programmes in India. The Ministry works towards ensuring accessible, affordable, and quality healthcare services for all citizens.",
      "Major focus areas include disease prevention, maternal and child health, population stabilization, medical education, digital health initiatives, and strengthening healthcare infrastructure across rural and urban regions."
    ],
    "vision-title": "Vision & Mission",
    "schemes-title": "Flagship Health Schemes",
    "infrastructure-title": "Healthcare Infrastructure",
    "digital-title": "Digital Health Initiatives",
    "programs-title": "Major Health Programmes",
    "gallery-title": "Health Initiatives Gallery",
    "advisory-title": "Public Health Advisory",
    "videos-title": "Health Awareness Videos",
    "leadership-title": "Leadership",
    "contact-title": "Contact Information",

  },
  hi: {
    "main-title": "स्वास्थ्य और परिवार कल्याण मंत्रालय",
    "sub-title": "भारत सरकार",
    "banner-text": "सभी नागरिकों के लिए स्वास्थ्य, कल्याण और देखभाल सुनिश्चित करना",
    "about-title": "मंत्रालय के बारे में",
    "about-text": [
      "स्वास्थ्य और परिवार कल्याण मंत्रालय भारत में स्वास्थ्य नीतियों, योजना, क्रियान्वयन और स्वास्थ्य कार्यक्रमों की निगरानी के लिए सर्वोच्च प्राधिकरण है। मंत्रालय सभी नागरिकों के लिए सुलभ, किफायती और गुणवत्तापूर्ण स्वास्थ्य सेवाओं को सुनिश्चित करने के लिए कार्य करता है।",
      "मुख्य ध्यान क्षेत्र में रोग निवारण, मातृ एवं शिशु स्वास्थ्य, जनसंख्या स्थिरीकरण, चिकित्सा शिक्षा, डिजिटल स्वास्थ्य पहलों, और ग्रामीण एवं शहरी क्षेत्रों में स्वास्थ्य सुविधाओं को मजबूत करना शामिल है।"
    ],
    "vision-title": "दृष्टि और मिशन",
    "schemes-title": "मुख्य स्वास्थ्य योजनाएं",
    "infrastructure-title": "स्वास्थ्य सुविधाएं",
    "digital-title": "डिजिटल स्वास्थ्य पहल",
    "programs-title": "प्रमुख स्वास्थ्य कार्यक्रम",
    "gallery-title": "स्वास्थ्य पहलों की तस्वीरें",
    "advisory-title": "सार्वजनिक स्वास्थ्य सलाह",
    "videos-title": "स्वास्थ्य जागरूकता वीडियो",
    "leadership-title": "नेतृत्व",
    "contact-title": "संपर्क जानकारी",
  }
};


function setLanguage(lang) {
  if (!translations[lang]) return;


  document.getElementById("en-btn").classList.toggle("active", lang === "en");
  document.getElementById("hi-btn").classList.toggle("active", lang === "hi");


  document.getElementById("main-title").textContent = translations[lang]["main-title"];
  document.getElementById("sub-title").textContent = translations[lang]["sub-title"];
  document.getElementById("banner-text").textContent = translations[lang]["banner-text"];
  document.getElementById("about-title").textContent = translations[lang]["about-title"];
  document.getElementById("vision-title").textContent = translations[lang]["vision-title"];
  document.getElementById("schemes-title").textContent = translations[lang]["schemes-title"];
  document.getElementById("infrastructure-title").textContent = translations[lang]["infrastructure-title"];
  document.getElementById("digital-title").textContent = translations[lang]["digital-title"];
  document.getElementById("programs-title").textContent = translations[lang]["programs-title"];
  document.getElementById("gallery-title").textContent = translations[lang]["gallery-title"];
  document.getElementById("advisory-title").textContent = translations[lang]["advisory-title"];
  document.getElementById("videos-title").textContent = translations[lang]["videos-title"];
  document.getElementById("leadership-title").textContent = translations[lang]["leadership-title"];
  document.getElementById("contact-title").textContent = translations[lang]["contact-title"];


  const aboutParagraphs = document.querySelectorAll("#about p");
  const aboutTexts = translations[lang]["about-text"];
  aboutParagraphs.forEach((p, i) => {
    p.textContent = aboutTexts[i] || p.textContent;
  });


  window.scrollTo({ top: 0, behavior: "smooth" });
}


document.addEventListener("DOMContentLoaded", () => {
  setLanguage("en");
});
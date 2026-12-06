// --- Sanskrit Roots - Universal Language Engine ---
let currentLang = localStorage.getItem("siteLang") || "hi";

function applyLanguage(lang) {
    document.querySelectorAll("[data-hi]").forEach(el => {
        const text = el.getAttribute("data-" + lang);
        if (text) {
            // अगर इनपुट या टेक्स्टएरिया है तो उसका placeholder बदलें
            if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                el.placeholder = text;
            } else {
                el.innerHTML = text; // अन्य सभी के लिए टेक्स्ट बदलें
            }
        }
    });

    // नेवबार के बटन का टेक्स्ट बदलना
    const btn = document.getElementById("langBtn");
    if (btn) {
        btn.innerHTML = (lang === "hi") ? "🌐 English" : "🌐 हिन्दी";
    }
}

function toggleLanguage() {
    currentLang = (currentLang === "hi") ? "en" : "hi";
    localStorage.setItem("siteLang", currentLang); // छात्र की पसंद याद रखें
    applyLanguage(currentLang);
}

// पेज लोड होते ही तुरंत सही भाषा लागू करना
document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(currentLang);
});

// js/config.js
const SUPABASE_URL = "https://mhhltddsfzfpixdupblq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1oaGx0ZGRzZnpmcGl4ZHVwYmxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE4ODEzMjEsImV4cCI6MjA4NzQ1NzMyMX0.eB2FM0yaTUCFdyug3FLug6GRI0H_uQhBa8-DWSCdh6c";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// 💸 YOUR PAYSTACK PUBLIC KEY (For Real MoMo Payments)
const PAYSTACK_PUBLIC_KEY = "pk_test_YOUR_PAYSTACK_KEY"; 

// 🏛️ University of Ghana Grading System
function calculateUGGrade(score, maxScore) {
    const p = (score / maxScore) * 100;
    if (p >= 80) return { grade: 'A', points: 4.0 };
    if (p >= 75) return { grade: 'B+', points: 3.5 };
    if (p >= 70) return { grade: 'B', points: 3.0 };
    if (p >= 65) return { grade: 'C+', points: 2.5 };
    if (p >= 60) return { grade: 'C', points: 2.0 };
    if (p >= 55) return { grade: 'D+', points: 1.5 };
    if (p >= 50) return { grade: 'D', points: 1.0 };
    return { grade: 'F', points: 0.0 };
}

// --- QUIST WHATSAPP BOT LOGIC ---
function toggleChat() { 
    document.getElementById('chatbotWindow').classList.toggle('open'); 
}

function processChat() {
    const inputField = document.getElementById('chatInput');
    const userText = inputField.value.trim();
    if(!userText) return;
    
    // Show user message
    appendMessage(userText, 'msg-user');
    inputField.value = '';

    // Bot replies instantly with WhatsApp redirect
    setTimeout(() => {
        appendMessage("Awesome! Let's get you sorted. Click the button below to message our Admin directly on WhatsApp to join the Study Group.", 'msg-bot');
        
        // 0592747794 formatted for WhatsApp API (+233 for Ghana)
        const waLink = "https://wa.me/233592747794?text=Hello%20Quist%20Technologies!%20I%20am%20from%20the%20EduMasters%20platform%20and%20I%20want%20to%20join%20a%20study%20group.";
        
        const btnHtml = `<a href="${waLink}" target="_blank" class="wa-btn">💬 Open WhatsApp Now</a>`;
        appendMessage(btnHtml, 'msg-bot');
    }, 600);
}

function appendMessage(text, className) {
    const chatBody = document.getElementById('chatBody');
    chatBody.innerHTML += `<div class="chat-msg ${className}">${text}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight; // Auto-scroll to bottom
}

function handleChatEnter(e) { if(e.key === 'Enter') processChat(); }

// =========================================================
// 📢 GLOBAL DYNAMIC AD BANNER SYSTEM
// =========================================================

// Edit this list anytime you get a new advertiser!
const siteAds = [
    { 
        text: "🔥 Get Cheap MTN, Telecel & AirtelTigo Data Instantly! Click Here.", 
        link: "https://klikgain.com/store/store-1761329385610-fvdf5758j",  // <-- Put your data website link here
        bg: "linear-gradient(135deg, #e15f41, #c44569)" 
    },
    { 
        text: "📢 Advertise your business to hundreds of students here! Click to chat.", 
        link: "https://wa.me/233592747794?text=Hello,%20I%20want%20to%20place%20an%20ad%20on%20EduMasters", 
        bg: "linear-gradient(135deg, #0984e3, #6c5ce7)" 
    },
    { 
        text: "💻 Quality Student Laptops at Discounted Prices. Shop Now!", 
        link: "#", 
        bg: "linear-gradient(135deg, #00b894, #00cec9)" 
    }
];

let currentAdIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    // 1. Create the Ad Banner Element
    const adBanner = document.createElement("a");
    adBanner.id = "global-ad-banner";
    adBanner.className = "ad-banner no-print";
    adBanner.target = "_blank"; // Opens ad in a new tab
    
    // 2. Insert it at the very top of the screen
    document.body.insertBefore(adBanner, document.body.firstChild);

    // 3. Function to change the ad
    function updateAd() {
        const ad = siteAds[currentAdIndex];
        adBanner.href = ad.link;
        adBanner.style.background = ad.bg;
        adBanner.innerHTML = `<span class="ad-badge">Sponsored</span> <span class="ad-text">${ad.text}</span>`;
        
        // Move to the next ad, loop back to 0 if at the end
        currentAdIndex = (currentAdIndex + 1) % siteAds.length;
    }

    // Load first ad immediately
    updateAd();
    
    // Rotate the ad every 5 seconds (5000 milliseconds)
    setInterval(updateAd, 5000);
});

// =========================================================
// 🎉 THE BOSS'S BIRTHDAY COUNTDOWN WIDGET
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Create the Widget Box
    const bdayWidget = document.createElement("div");
    bdayWidget.id = "bday-widget";
    bdayWidget.className = "bday-widget no-print";
    document.body.appendChild(bdayWidget);

    // 2. Set the Exact Target Date (February 25, 2026 at 12:00 AM)
    const targetDate = new Date("2026-02-25T00:00:00").getTime();

    // 3. PUT YOUR PICTURE LINK HERE! 👇
    const myPicture = "https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png"; 

    // 4. Start the Timer
    const bdayTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance > 0) {
            // COUNTDOWN MODE (Before 12:00 AM)
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Format to keep 2 digits (e.g., 09s instead of 9s)
            const hrsStr = hours < 10 ? '0' + hours : hours;
            const minStr = minutes < 10 ? '0' + minutes : minutes;
            const secStr = seconds < 10 ? '0' + seconds : seconds;

            bdayWidget.innerHTML = `
                <div class="bday-title">👑 CEO's Birthday In:</div>
                <div class="bday-time">${days}d ${hrsStr}h ${minStr}m ${secStr}s</div>
            `;
        } else {
            // CELEBRATION MODE! (It is exactly 12:00 AM or later!)
            clearInterval(bdayTimer); // Stop the clock
            bdayWidget.classList.add('bday-celebration'); // Turn the box orange/red
            
            bdayWidget.innerHTML = `
                <div class="fireworks"></div>
                <img src="${myPicture}" alt="Boss Birthday" class="bday-pic">
                <div class="bday-msg">Happy Birthday Boss! 🎉🎂</div>
            `;
        }
    }, 1000); // Updates every 1 second
});
// seed-data.js
// =============================================
// FIREBASE SEED SCRIPT
// Run this ONCE to populate your database with initial data.
//
// HOW TO USE:
// 1. Install: npm install firebase
// 2. Replace firebaseConfig below with your own
// 3. Run: node seed-data.js
// =============================================

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, setDoc, doc } = require('firebase/firestore');

// ⚠️ Replace with YOUR Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
  console.log('🌱 Seeding database...');

  // ===== PROFILE =====
  await setDoc(doc(db, 'settings', 'profile'), {
    name: "Md. Siam Hossen",
    role: "AI Automation Learner & Freelancer",
    bio: "Building intelligent automation solutions that save time and scale businesses. Expert in n8n, Make, and AI-powered workflows.",
    aboutText: "I'm an AI Automation specialist who helps businesses save time and scale smarter using tools like n8n, Make, and custom AI solutions. I focus on building reliable, maintainable automation pipelines that actually solve real problems.",
    email: "siamhossen@gmail.com",
    location: "Khulna, Bangladesh",
    availability: "Open to Work",
    cvLink: "",
    statProjects: "10+",
    statClients: "5+",
    statExp: "1+",
    profileImage: ""
  });
  console.log('✅ Profile seeded');

  // ===== SOCIAL LINKS =====
  await setDoc(doc(db, 'settings', 'social'), {
    links: [
      { label: "GitHub", icon: "fab fa-github", url: "https://github.com/siamhossen" },
      { label: "LinkedIn", icon: "fab fa-linkedin-in", url: "" },
      { label: "WhatsApp", icon: "fab fa-whatsapp", url: "" },
      { label: "Telegram", icon: "fab fa-telegram-plane", url: "" },
      { label: "Facebook", icon: "fab fa-facebook-f", url: "" },
    ]
  });
  console.log('✅ Social links seeded');

  // ===== SKILLS =====
  const skills = [
    {
      category: "Automation Tools",
      icon: "fas fa-cogs",
      order: 1,
      items: [
        { name: "n8n", level: 90 },
        { name: "Make (Integromat)", level: 85 },
        { name: "Zapier", level: 75 }
      ]
    },
    {
      category: "AI & Chatbots",
      icon: "fas fa-robot",
      order: 2,
      items: [
        { name: "OpenAI API", level: 80 },
        { name: "AI Prompt Engineering", level: 85 },
        { name: "Flowise", level: 70 }
      ]
    },
    {
      category: "Web Technologies",
      icon: "fas fa-code",
      order: 3,
      items: [
        { name: "HTML & CSS", level: 85 },
        { name: "JavaScript", level: 75 },
        { name: "Firebase", level: 70 }
      ]
    }
  ];
  for (const s of skills) {
    await addDoc(collection(db, 'skills'), s);
  }
  console.log('✅ Skills seeded');

  // ===== PROJECTS =====
  const projects = [
    {
      title: "AI Customer Support Bot",
      desc: "An intelligent chatbot that handles customer inquiries 24/7, reducing support tickets by 60%.",
      tags: ["n8n", "OpenAI", "Automation"],
      github: "",
      live: "",
      icon: "fas fa-robot",
      order: 1
    },
    {
      title: "Lead Generation Automation",
      desc: "Automated lead capture from LinkedIn, enrichment via Clay, and CRM sync using Make.com.",
      tags: ["Make", "LinkedIn", "CRM"],
      github: "",
      live: "",
      icon: "fas fa-search",
      order: 2
    },
    {
      title: "WhatsApp Business Automation",
      desc: "Full-featured WhatsApp bot with appointment booking and order tracking integration.",
      tags: ["WhatsApp", "n8n", "API"],
      github: "",
      live: "",
      icon: "fab fa-whatsapp",
      order: 3
    }
  ];
  for (const p of projects) {
    await addDoc(collection(db, 'projects'), p);
  }
  console.log('✅ Projects seeded');

  // ===== SERVICES =====
  const services = [
    {
      title: "Workflow Automation",
      desc: "I build end-to-end automation workflows using n8n and Make that eliminate repetitive manual tasks and save hours every week.",
      icon: "fas fa-cogs",
      order: 1
    },
    {
      title: "AI Chatbot Development",
      desc: "Custom AI-powered chatbots for your website, WhatsApp, or Telegram — trained on your data to handle real customer conversations.",
      icon: "fas fa-robot",
      order: 2
    },
    {
      title: "API Integration",
      desc: "Connect your apps, CRMs, databases and third-party services together for seamless data flow without manual copy-pasting.",
      icon: "fas fa-plug",
      order: 3
    },
    {
      title: "AI Lead Generation",
      desc: "Automated systems to find, qualify, enrich, and reach out to potential clients — all on autopilot while you sleep.",
      icon: "fas fa-bullseye",
      order: 4
    }
  ];
  for (const s of services) {
    await addDoc(collection(db, 'services'), s);
  }
  console.log('✅ Services seeded');

  console.log('\n🎉 All data seeded successfully!');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});

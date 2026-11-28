import misa from "../assets/images/misa.png";
import meno from "../assets/images/meno.png";
import crownAndAmber from "../assets/images/crown-and-amber.png";
import milesiaAtollResort from "../assets/images/milesia-atoll-resort.png";
import voidbass from "../assets/images/voidbass.png";

export const projects = [
  {
    id: "meno",
    title: {
      en: "Meno",
      jp: "Meno",
    },
    image: meno,
    description: {
      en: "This is a simple, user-friendly all-in-one app that combines a calendar, to-do list, and notes into a single platform. I handled the entire process from planning and UI design to implementation and App Store release. To help users manage their daily schedules, tasks, and notes in one place, I focused on intuitive usability and a simple, cohesive design.",
      jp: "カレンダー・ToDo・メモをひとつにまとめた、シンプルで使いやすいオールインワンアプリです。企画・UI設計から実装、App Storeへの公開まで一貫して行いました。日々の予定やタスク、メモをひとつのアプリで管理できるよう、直感的な操作性とシンプルで統一感のあるデザインを重視して制作しています。",
    },
    techStack:
      "React Native / TypeScript / Expo / Expo Router / AsyncStorage / i18next / Expo Notifications / Biometric authentication / Google AdMob / HTML / CSS / Firebase Hosting",
    appStore: {
      jp: "https://apps.apple.com/jp/app/meno-カレンダー-todo-メモ/id6802020654",
      en: "https://apps.apple.com/us/app/meno-calendar-to-do-notes/id6802020654",
    },
  },
  {
    id: "portfolio",
    title: {
      en: "Portfolio Website",
      jp: "ポートフォリオサイト",
    },
    image: misa,
    description: {
      en: "This is my personal portfolio website. Using Firebase and Cloud Firestore, I implemented a feature that allows visitor claps to be shared and updated in real time. I also incorporated a Japanese-English language switcher, responsive design, and an interactive UI, focusing on simplicity, usability, and design consistency.",
      jp: "自身のポートフォリオサイトです。FirebaseとCloud Firestoreを利用し、訪問者の拍手数をリアルタイムで共有・更新できる機能を実装しています。そのほか、日本語・英語の切り替え機能やレスポンシブデザイン、インタラクティブなUIを取り入れ、シンプルさ・使いやすさ・デザインの一貫性を重視して制作しました。",
    },
    techStack:
      "React / JavaScript / HTML / CSS / Vite / React Icons / Firebase / Cloud Firestore",
    github: "https://github.com/misadev19/misa-portfolio",
    url: "https://misa-dev.vercel.app/",
  },
  {
    id: "crown-and-amber",
    title: {
      en: "CROWN & AMBER",
      jp: "CROWN & AMBER",
    },
    image: crownAndAmber,
    description: {
      en: "A fictional tea brand e-commerce website built with React and Vite. Designed with a focus on elegant visual design, responsive layouts, and an immersive shopping experience.",
      jp: "架空の紅茶ブランド「CROWN & AMBER」のECサイトを想定して制作したWebサイトです。エレガントなビジュアルデザインとレスポンシブ対応を意識し、ブランドの世界観を感じられるサイトを目指しました。",
    },
    techStack:
      "React / TypeScript / HTML / CSS / Vite / React Router / i18next / Vercel",
    github: "https://github.com/misadev19/crown-and-amber",
    url: "https://crown-and-amber.vercel.app/",
  },
  {
    id: "milesia-atoll-resort",
    title: {
      en: "Milesia Atoll Resort",
      jp: "Milesia Atoll Resort",
    },
    image: milesiaAtollResort,
    description: {
      en: "A fictional luxury resort landing page inspired by the Maldives. Built with HTML and CSS, featuring scroll-based animations and immersive visual transitions using GSAP.",
      jp: "モルディブのラグジュアリーリゾートをイメージした架空のLPサイトです。HTMLとCSSをベースに、GSAPを使用したスクロールアニメーションや視覚的なトランジションを取り入れ、リゾートの世界観を表現しました。",
    },
    techStack: "HTML / CSS / JavaScript / GSAP / ScrollTrigger / Vercel",
    github: "https://github.com/misadev19/milesia-atoll-resort",
    url: "https://milesia-atoll-resort.vercel.app/",
  },
  {
    id: "voidbass",
    title: {
      en: "VOIDBASS",
      jp: "VOIDBASS",
    },
    image: voidbass,
    description: {
      en: "A fictional audio brand e-commerce website built with React and Vite. Designed with a dark and immersive visual style, featuring smooth animations and interactive UI elements using GSAP.",
      jp: "架空のオーディオブランド「VOIDBASS」のECサイトを想定して制作したWebサイトです。ダークで没入感のあるビジュアルデザインをベースに、GSAPによる滑らかなアニメーションやインタラクティブなUIを取り入れ、ブランドの世界観を表現しました。",
    },
    techStack:
      "React / JavaScript / HTML / CSS / Vite / GSAP / React Router / React Icons / Vercel",
    github: "https://github.com/misadev19/VOIDBASS",
    url: "https://voidbass.vercel.app/",
  },
];

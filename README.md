# Portfolio Website

A personal portfolio website built with React.

The website showcases my profile, apps, and web projects.
It features a simple and clean design, with Japanese and English language support and a web applause feature that allows visitors to send applause.

[日本語版はこちら](./README.ja.md)

## Live Demo

[View Portfolio](https://misa-dev.vercel.app/)

## Features

- Responsive design
- Japanese and English language support
- Smooth scrolling
- Profile and project showcase
- Modal windows for detailed project information
- Web applause feature (anonymous access without Firebase Authentication, with real-time applause count sharing and updates using Cloud Firestore)
- Contact section

## Tech Stack

- React
- JavaScript
- HTML
- CSS
- Vite
- React Icons
- Firebase
- Cloud Firestore
- Git
- GitHub
- Vercel

## Getting Started

```bash
npm install
npm run dev
```

### Firebase Configuration

This project uses Firebase Firestore.

To run the project locally, create a `.env.local` file in the project root and add your Firebase configuration values.

Refer to `.env.example` for the required environment variables:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

You can obtain these values from the Firebase Console.

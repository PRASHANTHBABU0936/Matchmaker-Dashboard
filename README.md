# 💖 Matchmaker Dashboard MVP

## 🚀 Live Demo

https://matchmaker-dashboard-red.vercel.app/dashboard

## 📂 GitHub Repository

https://github.com/PRASHANTHBABU0936/Matchmaker-Dashboard

---

## 🔐 Demo Credentials

Username: admin
Password: password

---

## 📌 Project Overview

This project is a Matchmaker Dashboard MVP designed to help matchmaking teams efficiently manage customers, track their journey, and assign compatible matches. The dashboard provides an intuitive interface for viewing verified profiles, analyzing compatibility, and managing matchmaking workflows in a scalable way.

---

## ✨ Features

### 🔑 Authentication

* Basic login system for matchmakers

### 📊 Dashboard

* View all assigned customers
* Key details: Name, Age, City, Marital Status, Status Tag

### 👤 Customer Detail View

* Full biodata including:

  * Personal details (Name, Age, Gender, Location)
  * Professional details (Company, Income, Education)
  * Preferences (Kids, Relocation, Pets)
  * Cultural attributes (Religion, Caste, Languages)

### ❤️ Matchmaking System

* Suggests potential matches dynamically
* Gender-specific matching logic implemented

### 🤖 AI Integration

* Match scoring with explanation (e.g., "High Potential Match")
* Helps matchmakers understand *why* a match is recommended

### 📩 Match Action

* “Send Match” button
* Simulates sending match via toast/modal

---

## 🧠 Tech Stack

* **Frontend & Backend:** Next.js (Fullstack)
* **Styling:** CSS Modules
* **Data:** Static JSON (mock profiles)
* **AI:** OpenAI API (for scoring / explanations)
* **Hosting:** Vercel

---

## ⚙️ Matching Logic

### 👨 For Male Customers:

* Matches with women who are:

  * Younger
  * Shorter
  * Lower or similar income
  * Matching preference on children

### 👩 For Female Customers:

* Matches based on:

  * Profession compatibility
  * Relocation preferences
  * Lifestyle & value alignment
  * Long-term compatibility factors

---

## 🤖 AI Usage

AI is used to enhance the matchmaking experience by:

* Generating match scores (e.g., High / Medium / Low compatibility)
* Providing contextual explanations for matches
* Assisting matchmakers in making better decisions
* (Optional) Generating personalized intro messages

---

## 📊 Assumptions Made

* Preferences are simplified into structured logic
* Income, height, and age are treated as primary filters
* Cultural compatibility is approximated using basic fields
* AI scoring is rule-based + prompt-enhanced
* Static dataset used for MVP scalability

---

## 📈 Future Improvements

* Real database integration (MongoDB / Firebase)
* Advanced AI-based compatibility (ML models)
* Real-time chat between matches
* Matchmaker analytics dashboard
* Better personalization engine

---

## 🎯 Conclusion

This MVP demonstrates a scalable and practical matchmaking system combining structured logic with AI enhancements. It provides a strong foundation for building a real-world matchmaking product.

---

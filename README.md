# 🛒 E-Commerce Content & Social Media Ad Automation System (AutoShop AI)

An AI-powered automation platform that transforms raw product information into fully formatted website product listings and 5 high-converting Facebook ad variations with one-click automatic publishing.

---

## 📌 Features & Core Workflow

### 1. **Single Raw Text Input & Auto-Detection**
* **Single Large Input Field**: Simply paste or type raw product notes (title, price, regular price, specs, features, target audience).
* **Auto-Detection Engine**: Automatically detects:
  * Product Name & URL Slug
  * Offer Price & Regular Price
  * Product Category
  * Technical Specifications Table
  * Bulleted Feature List
  * SEO Meta Title, Description & Tags
  * 5 Facebook Ad Variations

### 2. **5 Facebook Ad Copy Variations (Strict No-Emoji Policy)**
  1. *Short & Punchy Hook* (Quick Hook + CTA)
  2. *Problem & Solution* (Pain point focused)
  3. *Storytelling & Lifestyle* (Relatable use-case)
  4. *Urgency & Big Discount* (Limited stock/offer focus)
  5. *Features Highlight* (Bullet points focus)

### 3. **Full Inline Editing & Preview Dashboard**
* Interactive tab switcher between **Website Product Post** and **Facebook Ads (5x)**.
* Click **Edit Detected Data** to modify Title, Price, Category, Specs Table (add/remove rows), and Full Description.
* Direct inline editing for Facebook Ad headlines and captions.
* Developer-friendly clean typography and 100% mobile responsive UI.

### 4. **One-Click Simultaneous Publishing**
* **Website Publishing**: Automatically pushes the detailed product post to your E-Commerce website via API / Webhook.
* **Facebook Page Publishing**: Directly posts the selected ad variation (headline, caption, and image) to your Facebook Page using the official **Facebook Graph API**.

---

## 🛠️ Architecture & Tech Stack

* **Framework**: **Next.js 16.3.0 (App Router, TypeScript)** + **Tailwind CSS v4**
* **AI Generation Engine**: **Google Gemini API (`gemini-flash-latest`, `gemini-2.5-flash`) / OpenAI GPT-4o**
* **Social Media Integration**: **Facebook Graph API** (`/v19.0/{page_id}/photos` & `/v19.0/{page_id}/feed`)
* **Website Connector**: **REST API / Webhooks / Database API**
* **Design & Typography**: Developer font stack (`font-mono`), Glassmorphism UI, Zero-Emoji compliance

---

## 🚀 System Flowchart

```
[Single Raw Text Input & Image URL]
              │
              ▼
    [AI Auto-Detect Engine]
       ├──> Website Detailed Post & Specs Table
       └──> 5x FB Ad Variations (Short, Solution, Story, Urgency, Features)
              │
              ▼
    [Editable Preview & Selection Dashboard]
       ├── (User Reviews / Edits Detected Data)
       └── (Selects preferred FB Ad)
              │
              ▼
     [Publishing Trigger]
       ├──> Website API ──> [Website Product Live]
       └──> FB Graph API ──> [Facebook Page Post Live]
```

---

## 💻 Local Setup & Development

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd automation
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables (`.env.local`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   FB_PAGE_ID=your_facebook_page_id
   FB_PAGE_ACCESS_TOKEN=your_facebook_page_access_token
   WEBSITE_API_URL=your_website_endpoint_url
   ```

4. Start development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

# 🚀 Portfolio CMS — Complete Setup Guide
## By: Md. Siam Hossen | Stack: Firebase + Vanilla JS

---

## 📁 Project Structure

```
portfolio-cms/
├── public/                  ← Your public website
│   ├── index.html           ← Main portfolio page
│   ├── css/
│   │   └── style.css        ← All styles
│   └── images/              ← Put your images here
├── admin/
│   └── index.html           ← Admin CMS dashboard
├── firestore.rules          ← Database security rules
├── firebase.json            ← Firebase hosting config
├── seed-data.js             ← Initial data script
└── SETUP_GUIDE.md           ← This file
```

---

## ✅ STEP 1: Create a Firebase Project

1. Go to: **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `siam-portfolio` (or anything you like)
4. **Disable Google Analytics** (not needed)
5. Click **"Create project"**

---

## ✅ STEP 2: Enable Authentication

1. In Firebase Console → **Build > Authentication**
2. Click **"Get started"**
3. Click on **"Email/Password"** provider
4. Toggle it to **Enabled**
5. Click **Save**

### Create your Admin Account:
1. Go to **Authentication > Users**
2. Click **"Add user"**
3. Enter your email (e.g. `admin@siamhossen.dev`) and a strong password
4. Click **"Add user"**

> ⚠️ **This is your real admin login. Keep it safe!**

---

## ✅ STEP 3: Enable Firestore Database

1. In Firebase Console → **Build > Firestore Database**
2. Click **"Create database"**
3. Select **"Start in production mode"**
4. Choose a location close to Bangladesh (e.g. `asia-south1`)
5. Click **Done**

---

## ✅ STEP 4: Set Security Rules

1. In Firebase Console → **Firestore > Rules** tab
2. Delete the existing content
3. Copy the contents of `firestore.rules` file
4. Paste it into the Rules editor
5. Click **"Publish"**

---

## ✅ STEP 5: Get Your Firebase Config

1. In Firebase Console → Click the **gear icon** (Settings)
2. Go to **Project Settings**
3. Scroll down to **"Your apps"** section
4. Click **"Add app"** → choose **Web** `</>`
5. Register the app (name it "portfolio")
6. Copy the `firebaseConfig` object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "siam-portfolio.firebaseapp.com",
  projectId: "siam-portfolio",
  storageBucket: "siam-portfolio.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123:web:abc..."
};
```

---

## ✅ STEP 6: Add Config to Your Files

You need to add your Firebase config in **TWO places**:

### 6a. In `public/index.html`
Find this section near the bottom:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",          ← Replace this
  authDomain: "YOUR_PROJECT...",   ← Replace this
  // ... etc
};
```

### 6b. In `admin/index.html`
Same thing — find the same `firebaseConfig` block and replace it.

---

## ✅ STEP 7: Seed Initial Data (Optional but Recommended)

This adds your initial portfolio content to the database.

1. Make sure you have **Node.js** installed
2. Open terminal in the project folder
3. Run:
```bash
npm install firebase
```
4. Edit `seed-data.js` — add your Firebase config at the top
5. Run:
```bash
node seed-data.js
```

You should see:
```
✅ Profile seeded
✅ Social links seeded
✅ Skills seeded
✅ Projects seeded
✅ Services seeded
🎉 All data seeded successfully!
```

---

## ✅ STEP 8: Deploy to Firebase Hosting

### Install Firebase CLI:
```bash
npm install -g firebase-tools
```

### Login:
```bash
firebase login
```

### Initialize in your project folder:
```bash
firebase init
```
- Select **Hosting** and **Firestore**
- Choose your Firebase project
- Set public directory to: `public`
- Configure as single-page app: **No**
- Don't overwrite index.html: **No**

### Deploy:
```bash
firebase deploy
```

Your site will be live at:
`https://YOUR-PROJECT-ID.web.app`

---

## 🎛️ HOW TO USE THE ADMIN DASHBOARD

1. Go to: `https://your-site.web.app/admin/`
2. Login with your Firebase Authentication email & password
3. Use the left sidebar to navigate:
   - **Dashboard** → Overview and recent messages
   - **Profile & About** → Edit your name, bio, photo, stats
   - **Skills** → Add/delete skill categories with progress bars
   - **Projects** → Add/edit/delete projects
   - **Services** → Add/edit/delete services
   - **Social Links** → Update all your social media URLs
   - **Messages** → Read and delete contact form submissions

> All changes appear **instantly** on your live website!

---

## 🔧 COMMON CUSTOMIZATIONS

### Change your profile photo:
1. Upload your photo to any image hosting (ImgBB, Cloudinary, etc.)
2. Copy the direct image URL
3. In Admin → Profile → paste URL → click Preview → Save

### Add a project:
1. Admin → Projects → fill the form → Add Project
2. For icon, use any FontAwesome class like `fas fa-robot`
   Browse icons at: https://fontawesome.com/icons

### Change the orange color:
In `public/css/style.css`, line 4:
```css
--orange: #FF6B2B;  ← Change this hex color
```

---

## 🔒 SECURITY SUMMARY

| Feature | Status |
|---------|--------|
| Admin login | ✅ Firebase Auth (real, secure) |
| Password storage | ✅ Firebase handles it (never stored in code) |
| Database access | ✅ Firestore Rules (public can only read/contact) |
| XSS Protection | ✅ All user content is sanitized before display |
| URL validation | ✅ All URLs validated before saving |
| Input limits | ✅ All inputs have maxlength limits |
| Security headers | ✅ Set in firebase.json |
| Admin route | ✅ Protected by Firebase Auth |

---

## 🌐 ALTERNATIVE DEPLOYMENT: Netlify

If you don't want to use Firebase Hosting:

1. Go to **https://netlify.com**
2. Drag and drop the `public` folder
3. For admin, put the `admin` folder inside `public`
4. Your site will be live!

> Note: With Netlify you still use Firebase as the backend (database + auth). Only the file hosting changes.

---

## 📧 CONTACT FORM EMAILS (Optional Enhancement)

Currently, contact messages are saved to Firestore only. To also receive email notifications:

1. Create a free account at **https://emailjs.com**
2. Connect your Gmail
3. In `public/index.html`, find the contact form submit handler
4. Add EmailJS code after the Firestore `addDoc` call:
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
  from_name: name,
  reply_to: email,
  subject: subject,
  message: message
});
```

---

## ❓ TROUBLESHOOTING

**"Permission denied" error:**
→ Check your Firestore Rules are published correctly

**Admin login not working:**
→ Make sure you created the user in Firebase Authentication console

**Site shows empty content:**
→ Run the seed-data.js script, or add data manually from admin panel

**Images not showing:**
→ Use direct image URLs (right-click image → "Copy image address")
→ ImgBB (https://imgbb.com) is free for hosting images

---

## 🎉 YOU'RE DONE!

Your portfolio is now:
- ✅ Production-ready
- ✅ Fully secure
- ✅ 100% editable from admin panel
- ✅ Real database (Firestore)
- ✅ Real authentication (Firebase Auth)
- ✅ XSS protected
- ✅ SEO optimized
- ✅ Contact form working
- ✅ Mobile responsive
- ✅ Deployable worldwide

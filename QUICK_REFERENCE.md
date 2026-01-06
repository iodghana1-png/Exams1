# Quick Reference Card

## 🚀 Start Here
```
1. Open: index.html
2. No setup required!
3. Start testing immediately
```

## 👤 Student Login
| Field | Value |
|-------|-------|
| Name | Any name |
| Email | Any email |
| Phone | Any number |
| Exam Code | EXAM2026 |

## 🔐 Admin Login
| Field | Value |
|-------|-------|
| Username | admin |
| Password | admin123 |

## 📋 Default Settings
- Exam Code: `EXAM2026`
- Duration: `60` minutes
- Passing Score: `50`%

## 🎯 What You Can Do

### As Student
- [x] Login with credentials
- [x] Answer multiple choice questions
- [x] Navigate between questions
- [x] See your score immediately
- [x] View correct answer count

### As Admin
- [x] View student attendance
- [x] See all grades and statistics
- [x] Add new questions
- [x] Delete questions
- [x] Change exam code
- [x] Adjust settings

## 📁 File Structure
```
Online Exams Portal/
├── index.html       ← Open this first!
├── Code.gs          ← Google Apps Script (optional)
├── README.md        ← Full documentation
├── SETUP.md         ← Setup instructions
├── FEATURES.md      ← Feature list
└── this file        ← Quick reference
```

## 🔧 Customization

### Change Exam Code
**Method 1 (Without Admin)**: Edit line ~868 in index.html
```javascript
code: 'EXAM2026',  // Change this
```

**Method 2 (As Admin)**: 
- Login → Settings → Enter new code → Save

### Change Admin Credentials
Edit line ~864 in index.html:
```javascript
username: 'admin',       // Change username
password: 'admin123'     // Change password
```

### Add Demo Questions
Edit `getDemoQuestions()` function around line 1200

### Change Colors
Edit CSS variables in `<style>` section:
- Purple: `#667eea` and `#764ba2`
- Text: `#333`
- Light: `#f0f0f0`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Can't type in inputs | ✓ Fixed - all working now |
| Questions won't save | Refresh page, check localStorage |
| Admin login fails | Check username (admin) & password (admin123) |
| No questions appear | Add questions in Admin Dashboard |
| Can't navigate questions | Make sure you selected an answer first |

## 💡 Tips & Tricks

1. **Test as Admin First**
   - Login to dashboard
   - Add some questions
   - Then test as student

2. **Add Quality Questions**
   - Clear question text
   - Distinct options
   - One clear correct answer

3. **Monitor Progress**
   - Check Overview for stats
   - View Grades for results
   - Use Settings to adjust difficulty

4. **Keyboard Shortcuts**
   - Tab: Move between inputs
   - Enter: Submit form
   - Space: Select option

## 📊 Grade Scale
| Score | Grade | Color |
|-------|-------|-------|
| 80%+ | Excellent | 🟢 Green |
| 70-79% | Good | 🔵 Blue |
| 50-69% | Fair | 🟡 Yellow |
| <50% | Poor | 🔴 Red |

## 🎨 UI Features
- Beautiful gradient backgrounds
- Smooth animations
- **Fully mobile responsive**
- **Touch-optimized interface**
- Dark admin dashboard
- Color-coded information
- Emoji indicators

## 📱 Mobile Testing
**Test on different screen sizes:**
```
Desktop: Press F12 → Toggle Device Mode (Ctrl+Shift+M)
```

| Device | Size | Orientation |
|--------|------|-------------|
| iPhone SE | 375px | Portrait/Landscape |
| iPhone 12 | 390px | Portrait/Landscape |
| iPad | 768px | Portrait/Landscape |
| Desktop | 1200px+ | Any |

**Mobile Features:**
- ✓ Touch-friendly buttons (44px+)
- ✓ Single-column layouts
- ✓ Readable text on small screens
- ✓ Proper input spacing
- ✓ Landscape mode support
- ✓ Notch-aware design
- ✓ Dark mode support

## 📱 Compatible With
- Desktop (Windows/Mac/Linux)
- Tablets (iPad/Android)
- Mobile phones
- All modern browsers

## ⚙️ LocalStorage Data
Application stores:
- All exam questions
- Student grades
- Admin settings
- Student attendance records

**Clears when**: You manually clear browser data
**Location**: Browser → Settings → Clear Data

## 🌐 Online Deployment
Copy `index.html` to:
- GitHub Pages
- Netlify (drag & drop)
- Vercel
- AWS S3
- Any static hosting

## 📞 Support
If something doesn't work:
1. Check browser console (F12 → Console)
2. Clear cache and refresh (Ctrl+Shift+Del)
3. Try different browser
4. Read README.md for details

## 🎓 Educational Tips
- Create comprehensive question banks
- Mix difficulty levels
- Provide clear feedback
- Track student progress
- Adjust passing score based on subject
- Review incorrect answers
- Improve questions based on data

---

**Status**: ✅ Ready to Use
**Last Update**: January 6, 2026

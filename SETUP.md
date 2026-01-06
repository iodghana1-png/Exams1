# Quick Start Guide

## Testing the Application

### Option 1: Direct Testing (No Setup Required)
1. Open `index.html` in any web browser
2. The application is fully functional and works offline

### Mobile Testing
1. **Desktop Browser Mobile Mode**
   - Open DevTools (F12)
   - Click device toggle (Ctrl+Shift+M)
   - Test on various screen sizes:
     - iPhone SE (375px)
     - iPhone 12 (390px)
     - iPhone 14 Pro Max (430px)
     - iPad (768px)
     - Tablet (1024px)

2. **Real Device Testing**
   - Use your actual smartphone/tablet
   - Test all features on touch device
   - Test landscape and portrait modes
   - Test with reduced motion enabled

3. **Responsive Features Tested**
   - ✓ Student login on mobile
   - ✓ Exam interface on touch devices
   - ✓ Admin dashboard on tablets
   - ✓ Results display on all sizes
   - ✓ Question management on mobile
   - ✓ Grade table on small screens

### Option 2: With Google Sheets Backend (Recommended for Production)

#### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named "Online Exam Portal"
3. Keep this tab open for later

#### Step 2: Setup Google Apps Script
1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete all existing code
3. Copy and paste the entire content of `Code.gs`
4. Save the project (Ctrl+S)
5. Give it a name like "Online Exam Portal Backend"

#### Step 3: Deploy as Web App
1. Click the **Deploy** button (top right)
2. Select **New deployment**
3. Choose type: **Web app**
4. Configure:
   - Execute as: Your email
   - Who has access: Anyone
5. Click **Deploy**
6. A dialog will appear with your deployment URL
7. **Copy this URL** (you'll need it next)

#### Step 4: Update index.html
1. Open `index.html` in a text editor
2. Find this line (around line 862):
   ```javascript
   const API_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace with your deployment URL:
   ```javascript
   const API_URL = 'https://script.google.com/macros/d/YOUR_DEPLOYMENT_ID/useweb';
   ```
4. Save the file

#### Step 5: Initialize Sheets
1. In Google Apps Script, go back to the Editor
2. Select the `deploy()` function from the dropdown (top center)
3. Click the **Run** button
4. Approve the authorization
5. Check your Google Sheet - you should see new sheets created:
   - Students
   - Grades
   - Questions

## Testing Credentials

### Student Login
- **Exam Code**: EXAM2026
- You can use any name, email, and phone number

### Admin Login
- **Username**: admin
- **Password**: admin123

## Test Workflow

### 1. Test Student Exam
1. Go to Student Portal
2. Enter any name, email, phone
3. Enter code: `EXAM2026`
4. Click "Start Examination"
5. Answer the demo questions
6. Submit exam
7. View your results

### 2. Test Admin Dashboard
1. Click "Administrator Login"
2. Enter username: `admin`
3. Enter password: `admin123`
4. View Overview - should show your student login
5. Go to Grades - should show your exam score
6. Go to Questions - see demo questions
7. Try adding a new question
8. Go back to Settings and change exam code to test

### 3. Test With Google Sheets (Optional)
After deploying to Google Apps Script:
1. The student data will be logged to the "Students" sheet
2. Grades will appear in the "Grades" sheet
3. Questions can be managed in the "Questions" sheet

## Troubleshooting

### Input Fields Not Working
✓ **FIXED** - All input fields are now properly configured

### Questions Not Saving
- Check that localStorage is enabled in your browser
- Try clearing browser cache
- Make sure you're clicking "+ Add Question" button

### Admin Login Not Working
- Verify username: `admin` (all lowercase)
- Verify password: `admin123`
- Check that Caps Lock is not on

### Google Apps Script Issues
1. Verify deployment URL is correct
2. Check that you granted authorization
3. Make sure you have edit access to the Google Sheet
4. Try redeploying the web app

## Features You Can Test

- ✓ Beautiful responsive design
- ✓ Student login with validation
- ✓ Exam with multiple questions
- ✓ Question navigation (Previous/Next)
- ✓ Answer tracking
- ✓ Results calculation
- ✓ Admin dashboard with 4 tabs
- ✓ Question management (Add/Delete)
- ✓ Grade viewing
- ✓ Student attendance tracking
- ✓ Statistics display
- ✓ Anti-copy protection
- ✓ Data persistence

## File Structure

```
Online Exams Portal/
├── index.html          (Main application - 1200+ lines)
├── Code.gs             (Google Apps Script backend)
├── README.md           (Complete documentation)
└── SETUP.md            (This file)
```

## Next Steps

1. Customize the exam code (in Admin Settings or Code)
2. Add your own questions (in Admin Dashboard)
3. Customize colors/styling in the CSS section
4. Add more admin accounts in the credentials section
5. Deploy to a web server for production use

## Support

For any issues:
1. Check that all input fields are visible and clickable
2. Verify localStorage is enabled
3. Clear browser cache and refresh
4. Check browser console for errors (F12 → Console)
5. Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)

---

**Ready to Use!** Open `index.html` and start testing now.

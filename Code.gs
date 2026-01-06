// Google Apps Script Backend for Online Examination Portal
// Copy this code to Google Apps Script in your Google Sheet

// Configuration
const SHEET_NAME = {
  STUDENTS: 'Students',
  GRADES: 'Grades',
  QUESTIONS: 'Questions'
};

// Initialize sheets if they don't exist
function initializeSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Create Students sheet
  if (!ss.getSheetByName(SHEET_NAME.STUDENTS)) {
    const studentsSheet = ss.insertSheet(SHEET_NAME.STUDENTS);
    studentsSheet.appendRow(['Name', 'Email', 'Phone', 'Code', 'Login Time', 'Logout Time', 'Status']);
  }
  
  // Create Grades sheet
  if (!ss.getSheetByName(SHEET_NAME.GRADES)) {
    const gradesSheet = ss.insertSheet(SHEET_NAME.GRADES);
    gradesSheet.appendRow(['Name', 'Email', 'Phone', 'Score', 'Total', 'Percentage', 'Grade', 'Timestamp']);
  }
  
  // Create Questions sheet
  if (!ss.getSheetByName(SHEET_NAME.QUESTIONS)) {
    const questionsSheet = ss.insertSheet(SHEET_NAME.QUESTIONS);
    questionsSheet.appendRow(['Question', 'Option 1', 'Option 2', 'Option 3', 'Option 4', 'Correct Answer']);
  }
}

// Main handler for all requests
function doPost(e) {
  try {
    const action = e.parameter.action;
    
    switch(action) {
      case 'recordStudentLogin':
        return recordStudentLogin(e.parameter);
      case 'recordGrade':
        return recordGrade(e.parameter);
      case 'addQuestion':
        return addQuestion(e.parameter);
      case 'getQuestions':
        return getQuestions();
      case 'getStudents':
        return getStudents();
      case 'getGrades':
        return getGrades();
      case 'deleteQuestion':
        return deleteQuestion(e.parameter.id);
      default:
        return sendResponse(false, 'Invalid action');
    }
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return sendResponse(false, error.toString());
  }
}

// Record student login
function recordStudentLogin(params) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.STUDENTS);
  
  sheet.appendRow([
    params.name,
    params.email,
    params.phone,
    params.code,
    new Date().toLocaleString(),
    '',
    'Active'
  ]);
  
  return sendResponse(true, 'Student login recorded');
}

// Record grade
function recordGrade(params) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.GRADES);
  
  const percentage = parseInt(params.percentage);
  let grade = 'F';
  if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B';
  else if (percentage >= 60) grade = 'C';
  else if (percentage >= 50) grade = 'D';
  
  sheet.appendRow([
    params.name,
    params.email,
    params.phone,
    params.score,
    params.total,
    percentage + '%',
    grade,
    new Date().toLocaleString()
  ]);
  
  return sendResponse(true, 'Grade recorded');
}

// Add question
function addQuestion(params) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.QUESTIONS);
  
  sheet.appendRow([
    params.question,
    params.option1,
    params.option2,
    params.option3,
    params.option4,
    params.correct
  ]);
  
  return sendResponse(true, 'Question added');
}

// Get all questions
function getQuestions() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.QUESTIONS);
  const data = sheet.getDataRange().getValues();
  
  const questions = [];
  for (let i = 1; i < data.length; i++) {
    questions.push({
      question: data[i][0],
      options: [data[i][1], data[i][2], data[i][3], data[i][4]],
      correct: parseInt(data[i][5]) - 1
    });
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    data: questions
  })).setMimeType(ContentService.MimeType.JSON);
}

// Get all students
function getStudents() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.STUDENTS);
  const data = sheet.getDataRange().getValues();
  
  const students = [];
  for (let i = 1; i < data.length; i++) {
    students.push({
      name: data[i][0],
      email: data[i][1],
      phone: data[i][2],
      loginTime: data[i][4],
      status: data[i][6]
    });
  }
  
  return sendResponse(true, 'Students retrieved', students);
}

// Get all grades
function getGrades() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.GRADES);
  const data = sheet.getDataRange().getValues();
  
  const grades = [];
  for (let i = 1; i < data.length; i++) {
    grades.push({
      name: data[i][0],
      email: data[i][1],
      phone: data[i][2],
      score: data[i][3],
      total: data[i][4],
      percentage: data[i][5],
      grade: data[i][6],
      timestamp: data[i][7]
    });
  }
  
  return sendResponse(true, 'Grades retrieved', grades);
}

// Delete question
function deleteQuestion(id) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME.QUESTIONS);
  sheet.deleteRow(parseInt(id) + 1);
  
  return sendResponse(true, 'Question deleted');
}

// Helper function to send response
function sendResponse(success, message, data = null) {
  const response = {
    success: success,
    message: message
  };
  
  if (data) {
    response.data = data;
  }
  
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

// Deploy function - call once to set up everything
function deploy() {
  initializeSheets();
  Logger.log('Initialization complete!');
}

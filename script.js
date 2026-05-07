// --- Q1: Future Student Names (Literal Array) ---
var studentNamesLiteral = [];

// --- Q2: Future Student Names (Object Array) ---
var studentNamesObject = new Array();

// --- Q3: String Array ---
var fruits = ["Apple", "Mango", "Banana"];

// --- Q4: Numbers Array ---
var scores = [85, 90, 78, 92];

// --- Q5: Boolean Array ---
var answers = [true, false, true, true];

// --- Q6: Mixed Array ---
var mixedData = ["Zoha", 22, true, null];

// --- Q7: Education Qualifications ---
var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h2>Qualifications:</h2>");
document.write("1) " + qualifications[0] + "<br>2) " + qualifications[1] + "<br>3) " + qualifications[2] + "<br>4) " + qualifications[3] + "<br>5) " + qualifications[4] + "<br>6) " + qualifications[5] + "<br>7) " + qualifications[6] + "<br>8) " + qualifications[7] + "<br><br>");

// --- Q8: Student Scores & Percentages ---
var students = ["Ali", "Sara", "Zain"];
var studentScores = [320, 230, 480];
var totalMarks = 500;

document.write("Score of " + students[0] + " is " + studentScores[0] + ". Percentage: " + (studentScores[0]/totalMarks*100) + "%<br>");
document.write("Score of " + students[1] + " is " + studentScores[1] + ". Percentage: " + (studentScores[1]/totalMarks*100) + "%<br>");
document.write("Score of " + students[2] + " is " + studentScores[2] + ". Percentage: " + (studentScores[2]/totalMarks*100) + "%<br><br>");

// --- Q9: Color Array Operations ---
var colors = ["Red", "Green", "Blue"];
document.write("Original Colors: " + colors + "<br>");

// a. Add to beginning
var colorToAddStart = prompt("What color to add to the start?");
colors.unshift(colorToAddStart);

// b. Add to end
var colorToAddEnd = prompt("What color to add to the end?");
colors.push(colorToAddEnd);

// c. Add two more
colors.unshift("Yellow", "Purple");

// d. Delete first
colors.shift();

// e. Delete last
colors.pop();

// f. Add at specific index
var indexToAdd = +prompt("At which index to add color?");
var colorName = prompt("Color name to add?");
colors.splice(indexToAdd, 0, colorName);

// g. Delete at specific index
var indexToDel = +prompt("From which index to delete?");
var countToDel = +prompt("How many colors to delete?");
colors.splice(indexToDel, countToDel);
document.write("Updated Colors: " + colors + "<br><br>");

// --- Q10: Sorting Array ---
var scoresList = [320, 230, 480, 120];
document.write("Scores: " + scoresList + "<br>");
scoresList.sort(); // Numbers ko arrange karne ke liye
document.write("Sorted Scores: " + scoresList + "<br><br>");

// --- Q11: Cities Array Copy ---
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(2, 4); // Index 2 aur 3 ko copy karega
document.write("Cities List: " + cities + "<br>");
document.write("Selected Cities: " + selectedCities + "<br><br>");

// --- Q12: Array to String ---
var arr = ["This ", " is ", " my ", " cat"];
var singleString = arr.join(""); // Saare elements ko jod dega
document.write("Array: " + arr + "<br>");
document.write("String: " + singleString + "<br><br>");

// --- Q13: FIFO (First In First Out) ---
var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
document.write("Out: " + devices.shift() + "<br>");
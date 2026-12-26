//Question 1. Create an array of 5 students objects
let students = [
  {name : 'James',
  score: 90,
  department : 'Mathematics'
},

  {name : 'Glory',
  score: 53,
  department : 'Statictics'
},

  {name : 'Blessing',
  score: 65,
  department : 'Biochemistry'
},

  {name : 'Esther',
  score: 45,
  department : 'Computer Engineering'
},

  {name : 'Deborah',
  score: 91,
  department : 'Economics'
}
];

//Question 2. Use conditional statements to add new student suing push()

students.push({
  name: 'Aduragbemi',
  score: 87,
  department: 'Food and Nutrition',
});

// Question 3. Display all students using a for loop
for (let i = 0; i < students.length; i++){
  console.log(`Name: ${students[i].name}`);
  console.log(`Score: ${students[i].score}`);
  console.log(`Department: ${students[i].department}`);
}
function result(){
  if (students.score >= 50){
    console.log('Passed');
  }else {
    console.log('Failed');
  }

  console.log("------------");
}


//Question 4. Function to calculate average score
function calculateAverage(){
  let total = 0;

  for (let i = 0; i < students.length; i++){
    total += students[1].score;
  }

  let average =  total / students.length;

  return average;
}

console.log("===== CLASS AVERAGE =====");
console.log(calculateAverage());

// Question 4b. Functions to display a particular student
function displayStudent(studentName) {
  let student = students.find(function (student){
    return student.name.toLowerCase() === studentName.toLowerCase();
  });

  if (student){
    console.log('===== STUDENT DETAILS=====');
    console.log(`Name: ${student.name}`);
    console.log(`Score: ${student.score}`);
    console.log(`Department: ${student.department}`);
  }else {
    console.log('Student not found.');
  }
}

displayStudent('Esther');

// Question 5. Use filter to get sudent swho passed
let passedStudents = students.filter(function (student) {
  return student.score >= 50;
});

console.log("===== STUDENTS WHO PASSED =====");
console.log(passedStudents);


//question 5b. Students who failed
let failedStudents = students.filter(function (student) {
  return student.score < 50;
});

console.log("===== STUDENTS WHO FAILED =====");
console.log(failedStudents);


// Question 5c. Use map() to create an array of student names
let studentNames = students.map(function (student) {
  return student.name;
});

console.log("===== STUDENT NAMES =====");
console.log(studentNames);



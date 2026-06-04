

// ── Student Database (fake in-memory database) 
const studentDatabase = [
  {
    id: 1,
    firstName: 'Amara',
    lastName: 'Nkosi',
    email: 'amara.nkosi@email.com',
    course: 'Full-Stack Web Development',
    age: 22,
  },
  {
    id: 2,
    firstName: 'Liam',
    lastName: 'Peterson',
    email: 'liam.peterson@email.com',
    course: 'Data Science & Machine Learning',
    age: 25,
  },
  {
    id: 3,
    firstName: 'Zanele',
    lastName: 'Dlamini',
    email: 'zanele.dlamini@email.com',
    course: 'UX/UI Design Fundamentals',
    age: 21,
  },
  {
    id: 4,
    firstName: 'Carlos',
    lastName: 'Mendoza',
    email: 'carlos.mendoza@email.com',
    course: 'Cybersecurity Essentials',
    age: 28,
  },
  {
    id: 5,
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@email.com',
    course: 'Cloud Computing & DevOps',
    age: 24,
  },
];


function demonstrateSynchronous() {
  console.log('Step-1 - The function is starting');
  console.log('Step-2 - The Process is in action');
  console.log('Step-3 - The function reached the final stage');
}

// Call the synchronous function immediately
demonstrateSynchronous();


function fetchAllStudentsWithDelay() {
  console.log('[async.js] Fetching student records... please wait 3 seconds.');

  setTimeout(function () {
    console.log('\n--- Student Database Records ---');

    studentDatabase.forEach(function (student) {
      console.log(
        'ID: '          + student.id        + ' | ' +
        'Name: '        + student.firstName  + ' ' + student.lastName + ' | ' +
        'Email: '       + student.email      + ' | ' +
        'Course: '      + student.course     + ' | ' +
        'Age: '         + student.age
      );
    });

    console.log('--- End of Records (' + studentDatabase.length + ' students) ---\n');
  }, 3000); // 3000ms = 3 seconds
}

// Invoke the async fetch function
fetchAllStudentsWithDelay();
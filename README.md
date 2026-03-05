📘 Student Activity Manager
📌 Project Description

Student Activity Manager ek ReactJS application hai jisme user students ko add kar sakta hai, unka attendance status mark kar sakta hai (Present / Absent), student ko delete kar sakta hai aur student ke details show / hide kar sakta hai.

Yeh project React state management aur component structure ko demonstrate karta hai.

<img width="1353" height="938" alt="student activity" src="https://github.com/user-attachments/assets/37cfb22e-ab87-4233-a1f4-fcbc08dd5521" />


🎯 Objective

Is project ka objective hai:

React me components ka use samajhna

useState hook ka use karna

Student list ko add, delete aur update karna

UI ko dynamic banana

⚙️ Features

➕ Add Student

❌ Delete Student

✅ Mark Student as Present

⛔ Mark Student as Absent

👁 Toggle Student Details

📊 Total Students Count Display

🏗 Project Structure
src
│
├── components
│   ├── StudentForm.js
│   ├── StudentList.js
│   └── StudentCard.js
│
├── App.js
├── App.css
└── index.js

🧩 Components Explanation
1️⃣ App.js

Main component jo:

Students ka state manage karta hai

Functions provide karta hai:

addStudent

deleteStudent

markStatus

toggleDetails

2️⃣ StudentForm.js

Is component ka use naya student add karne ke liye hota hai.

User input me student name enter karta hai aur Add button press karta hai.

3️⃣ StudentList.js

Yeh component saare students ki list display karta hai.

Agar koi student nahi ho to message show hota hai:

No Students Found
4️⃣ StudentCard.js

Har student ke liye ek card show hota hai jisme:

Student Name

Status (Present / Absent)

Buttons:

Present

Absent

Delete

Toggle Details

🖥 Technologies Used

⚛️ ReactJS

JavaScript (ES6)

HTML

CSS

🚀 Future Improvements

Future me project me ye features add kiye ja sakte hain:

Edit Student Name

Attendance History

Search Student

Local Storage / Database Save

Better UI with Bootstrap

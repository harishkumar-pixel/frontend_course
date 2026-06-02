function showCourses(){
    fetch("http://localhost:8080/courses")//API end point
    .then((Response)=>Response.json())
    .then((courses)=>{
        const dataTable = document.getElementById("coursetable")

        courses.forEach(course => {
            var row=`<tr>
            <td>${course.courseId}</td>
             <td>${course.courseName}</td>
              <td>${course.trainer}</td>
               <td>${course.durationInWeeks}</td>
               </tr>`

               dataTable.innerHTML+=row;
        });
    });
}

function showEnrolledStudents(){
   fetch("http://localhost:8080/courses/enrolled")//API end point
    .then((Response)=>Response.json())//http response into json object
    .then((students)=>{
        const dataTable = document.getElementById("enrolledtable")

        students.forEach(students => {
            var row=`<tr>
            <td>${students.name}</td>
             <td>${students.emailId}</td>
              <td>${students.courseName}</td>
               </tr>`

               dataTable.innerHTML+=row;
        });
    });
}
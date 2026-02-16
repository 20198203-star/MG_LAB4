type registeredStudents = {
    students: string[];
    };

function StudentList({students}: registeredStudents) {
    return (
      <>
        <ul>
            {students.map((students, index) => (
                <li key = {index}>{students}</li>
            ))}
        </ul>
      </>
    )
  }
  
  export default StudentList
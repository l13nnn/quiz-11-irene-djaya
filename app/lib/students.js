const defaultStudents = [
  { id: 1, name: 'Abigail Milka Kornelius', nis: '1001', major: "XII RPL" },
  { id: 2, name: 'Irene Djaya', nis: '1002', major: "XI RPL" },
];

let students = [...defaultStudents];

export function loadStudents() {
  return students;
}

export function saveStudents(updatedStudents) {
  students = updatedStudents;
}

export function getActiveStudents() {
  return students.filter(student => !student.deleted);
}
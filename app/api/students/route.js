import { NextResponse } from 'next/server';
import { getActiveStudents, saveStudents } from '../../lib/students';

export async function GET() {
  const students = getActiveStudents();
  return NextResponse.json(students);
}

export async function POST(req) {
  try {
    const body = await req.json();
    const students = getActiveStudents();
    const newStudent = {
      id: Date.now(),
      name: body.name,
      nis: body.nis,
      major: body.major,
    };
    students.push(newStudent);
    saveStudents(students);
    return NextResponse.json(newStudent, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to add student' }, { status: 500 });
  }
}
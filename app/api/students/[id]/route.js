import { NextResponse } from 'next/server';
import { loadStudents, saveStudents } from '../../../lib/students';

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const idNum = parseInt(id);
    const body = await req.json();
    const students = loadStudents();
    const index = students.findIndex((s) => s.id === idNum);
    if (index === -1) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }
    students[index] = { ...students[index], ...body };
    saveStudents(students);
    return NextResponse.json(students[index]);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update student' }, { status: 500 });
  }
}

export async function DELETE(_, { params }) {
  try {
    const { id } = await params;
    const idNum = parseInt(id);
    const students = loadStudents();
    const index = students.findIndex((s) => s.id === idNum);
    if (index === -1) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }
    students[index].deleted = true;
    saveStudents(students);
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete student' }, { status: 500 });
  }
}
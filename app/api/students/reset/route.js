import { NextResponse } from 'next/server';
import { saveStudents } from '../../../lib/students';

export async function POST() {
  const defaultStudents = [
    { id: 1, name: 'Abigail Milka Kornelius', nis: '1001', major: "XII RPL" },
    { id: 2, name: 'Irene Djaya', nis: '1002', major: "XI RPL" },
  ];
  saveStudents(defaultStudents);
  return NextResponse.json({ success: true });
}
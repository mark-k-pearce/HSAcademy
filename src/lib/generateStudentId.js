// src/lib/generateStudentId.js
export default function generateStudentId() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');

  const prefix = `${yyyy}${mm}${dd}9`;  // ends with fixed 9

  let xxx = '';
  while (xxx.length < 3) {
    const digit = Math.floor(Math.random() * 10);
    if (digit !== 4) xxx += digit;
  }

  return prefix + xxx + '8';
}

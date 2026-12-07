export function generateUniqueStudentId(existingIds = [], prefix = "SCH") {
  const year = new Date().getFullYear();
  let newId = "";
  let attempts = 0;

  do {
    const randomNum = Math.floor(10000 + Math.random() * 90000); // 5 digits
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"; // Exclude O and I to avoid confusion
    const randomChar = letters[Math.floor(Math.random() * letters.length)];
    newId = `${prefix}-${year}-${randomNum}${randomChar}`;
    attempts++;
  } while (existingIds.includes(newId) && attempts < 1000);

  return newId;
}

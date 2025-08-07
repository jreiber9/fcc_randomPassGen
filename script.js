function generatePassword(passLength) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  let result = ''
  for (let i = 0; i < passLength; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  };
  return result;
};

const password = generatePassword(6);

console.log(`Generated password: ${password}`)

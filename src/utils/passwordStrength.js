export function getPasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: '',
      hint: '',
    }
  }

  let score = 0
  if (password.length >= 6) score += 1
  if (password.length >= 8) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  if (password.length < 6 || score <= 2) {
    return {
      score: 1,
      label: 'Weak',
      hint: 'Use at least 6 characters with a mix of letters and numbers.',
    }
  }

  if (score === 3) {
    return {
      score: 2,
      label: 'Medium',
      hint: 'Add uppercase letters or a symbol for stronger security.',
    }
  }

  return {
    score: 3,
    label: 'Strong',
    hint: 'Good mix of length, case, numbers, and symbols.',
  }
}

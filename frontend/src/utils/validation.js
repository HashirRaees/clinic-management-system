export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

export const validatePassword = (pwd) => {
  if (pwd.length < 8) return 'Password must be at least 8 characters'
  if (!/[a-z]/.test(pwd)) return 'Password must contain lowercase letter'
  if (!/[A-Z]/.test(pwd)) return 'Password must contain uppercase letter'
  if (!/[!@#$%^&*]/.test(pwd)) return 'Password must contain special character (!@#$%^&*)'
  return null
}

export const validateForm = (fields, rules) => {
  const errors = {}
  for (const [name, rule] of Object.entries(rules)) {
    if (rule.required && !fields[name]) {
      errors[name] = `${name} is required`
      continue
    }
    if (rule.email && fields[name] && !validateEmail(fields[name])) {
      errors[name] = 'Invalid email'
      continue
    }
    if (rule.password && fields[name]) {
      const pwdErr = validatePassword(fields[name])
      if (pwdErr) errors[name] = pwdErr
    }
    if (rule.minLength && fields[name] && fields[name].length < rule.minLength) {
      errors[name] = `${name} must be at least ${rule.minLength} characters`
    }
  }
  return errors
}

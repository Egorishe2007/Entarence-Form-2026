export const loginRequest = async ({ email, password }) => {
  await new Promise((r) => setTimeout(r, 1500))

  // симуляция разных кейсов
  if (!navigator.onLine) {
    throw { code: 'NETWORK_ERROR', message: 'Нет интернета' }
  }

  if (email === '500@test.com') {
    throw { code: 'SERVER_ERROR', message: 'Ошибка сервера' }
  }

  if (email !== 'test@test.com') {
    throw { code: 'INVALID_EMAIL', message: 'Неверный email' }
  }

  if (password !== '123456') {
    throw { code: 'INVALID_PASSWORD', message: 'Неверный пароль' }
  }

  return {
    token: 'mock-token',
    user: { email },
  }
}
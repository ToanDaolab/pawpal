export interface User {
  id: string
  username: string
  password: string
  createdAt: string
}

export interface AuthState {
  isAuthenticated: boolean
  user: Omit<User, "password"> | null
}

// Hash password using simple encoding
export function hashPassword(password: string): string {
  if (typeof window !== "undefined") {
    return btoa(password + "pawpal_salt_2024")
  }
  return password
}

// Get users from localStorage
export function getUsers(): User[] {
  if (typeof window === "undefined") return []

  try {
    const users = localStorage.getItem("pawpal_users")
    return users ? JSON.parse(users) : []
  } catch {
    return []
  }
}

// Save users to localStorage
export function saveUsers(users: User[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("pawpal_users", JSON.stringify(users))
}

// Get current auth state
export function getAuthState(): AuthState {
  if (typeof window === "undefined") {
    return { isAuthenticated: false, user: null }
  }

  try {
    const authState = localStorage.getItem("pawpal_auth")
    return authState ? JSON.parse(authState) : { isAuthenticated: false, user: null }
  } catch {
    return { isAuthenticated: false, user: null }
  }
}

// Save auth state
export function saveAuthState(authState: AuthState): void {
  if (typeof window === "undefined") return
  localStorage.setItem("pawpal_auth", JSON.stringify(authState))
}

// Register new user
export function registerUser(username: string, password: string): { success: boolean; message: string } {
  const users = getUsers()

  // Check if username already exists
  const existingUser = users.find((user) => user.username === username)
  if (existingUser) {
    return { success: false, message: "Tên đăng nhập đã tồn tại" }
  }

  // Create new user
  const newUser: User = {
    id: Date.now().toString(),
    username,
    password: hashPassword(password),
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsers(users)

  return { success: true, message: "Đăng ký thành công" }
}

// Login user
export function loginUser(
  username: string,
  password: string,
): { success: boolean; message: string; user?: Omit<User, "password"> } {
  const users = getUsers()
  const hashedPassword = hashPassword(password)

  const user = users.find((u) => u.username === username && u.password === hashedPassword)

  if (!user) {
    return { success: false, message: "Tên đăng nhập hoặc mật khẩu không đúng" }
  }

  const userWithoutPassword = {
    id: user.id,
    username: user.username,
    createdAt: user.createdAt,
  }

  const authState: AuthState = {
    isAuthenticated: true,
    user: userWithoutPassword,
  }

  saveAuthState(authState)

  return { success: true, message: "Đăng nhập thành công", user: userWithoutPassword }
}

// Logout user
export function logoutUser(): void {
  const authState: AuthState = {
    isAuthenticated: false,
    user: null,
  }
  saveAuthState(authState)
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getAuthState().isAuthenticated
}

// Get current user
export function getCurrentUser(): Omit<User, "password"> | null {
  return getAuthState().user
}

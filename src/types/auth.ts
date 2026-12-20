export interface StudentAccount {
  id: string;
  fullName: string;
  email: string;
  indexNumber: string;
  password: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  indexNumber: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  user?: SessionUser;
}

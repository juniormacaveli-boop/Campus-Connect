import type { AuthResult, SessionUser, StudentAccount } from '../types/auth';

const ACCOUNTS_KEY = 'campusconnect_accounts_v1';
const SESSION_KEY = 'campusconnect_session_v1';

function readAccounts(): StudentAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StudentAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function toSessionUser(account: StudentAccount): SessionUser {
  return {
    id: account.id,
    fullName: account.fullName,
    email: account.email,
    indexNumber: account.indexNumber,
  };
}

export function registerStudent(input: {
  fullName: string;
  email: string;
  indexNumber: string;
  password: string;
}): AuthResult {
  const fullName = input.fullName.trim();
  const email = input.email.trim().toLowerCase();
  const indexNumber = input.indexNumber.trim().toUpperCase();
  const password = input.password;

  if (fullName.length < 2) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please enter a valid student email address.' };
  }
  if (indexNumber.length < 4) {
    return { ok: false, error: 'Please enter your student index number (e.g. BC/ITS/24/155).' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters long.' };
  }

  const accounts = readAccounts();
  const duplicate = accounts.find(
    (acc) => acc.email === email || acc.indexNumber === indexNumber,
  );
  if (duplicate) {
    return {
      ok: false,
      error: 'An account with this email or index number already exists.',
    };
  }

  const newAccount: StudentAccount = {
    id: crypto.randomUUID(),
    fullName,
    email,
    indexNumber,
    password,
    createdAt: new Date().toISOString(),
  };

  writeAccounts([...accounts, newAccount]);
  const user = toSessionUser(newAccount);
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  return { ok: true, user };
}

export function signInStudent(input: {
  identifier: string;
  password: string;
}): AuthResult {
  const identifier = input.identifier.trim();
  const password = input.password;

  if (!identifier || !password) {
    return { ok: false, error: 'Please enter both your email/index number and password.' };
  }

  const normalizedEmail = identifier.toLowerCase();
  const normalizedIndex = identifier.toUpperCase();
  const accounts = readAccounts();

  const match = accounts.find(
    (acc) =>
      (acc.email === normalizedEmail || acc.indexNumber === normalizedIndex) &&
      acc.password === password,
  );

  if (!match) {
    return { ok: false, error: 'Invalid email/index number or password.' };
  }

  const user = toSessionUser(match);
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return { ok: true, user };
}

export function getCurrentSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function signOutStudent(): void {
  localStorage.removeItem(SESSION_KEY);
}

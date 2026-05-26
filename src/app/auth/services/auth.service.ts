import { Injectable, signal } from '@angular/core';
import { User } from '@auth/interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USERS_KEY = 'app_users';
  private readonly SESSION_KEY = 'app_session';

  isAuthenticated = signal(false);
  currentUser = signal<User | null>(null);

  constructor() {
    this.loadSession();
    this.seedDefaultUsers();
  }

  private loadSession(): void {
    const session = localStorage.getItem(this.SESSION_KEY);
    if (session) {
      const user = JSON.parse(session) as User;
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
    }
  }

  private getUsers(): User[] {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  private seedDefaultUsers(): void {
    const users = this.getUsers();
    if (users.length === 0) {
      this.saveUsers([
        {
          id: crypto.randomUUID(),
          usuario: 'admin',
          email: 'admin@test.com',
          password: '123456',
          nombre: 'Administrador',
          roles: ['admin'],
        },
        {
          id: crypto.randomUUID(),
          usuario: 'user',
          email: 'user@test.com',
          password: '123456',
          nombre: 'Usuario Demo',
          roles: ['user'],
        },
      ]);
    }
  }

  login(usuario: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(
      (u) => u.usuario === usuario && u.password === password
    );
    if (user) {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
      this.currentUser.set(user);
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  register(
    usuario: string,
    email: string,
    password: string,
    nombre: string
  ): boolean {
    const users = this.getUsers();
    const exists = users.some(
      (u) => u.usuario === usuario || u.email === email
    );
    if (exists) return false;

    const newUser: User = {
      id: crypto.randomUUID(),
      usuario,
      email,
      password,
      nombre,
      roles: ['user'],
    };
    users.push(newUser);
    this.saveUsers(users);
    return true;
  }

  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }
}

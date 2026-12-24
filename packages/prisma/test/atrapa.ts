/** Atrapa klienta Prismy: te same kształty typów, co w wygenerowanym kliencie, dane w pamięci. */
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

export interface User {
  id: number;
  email: string;
  name: string | null;
}

type Where = { id?: number; email?: string };
type Select = { [K in keyof User]?: boolean };
type Args = { where?: Where; select?: Select };
type Wynik<A> = A extends { select: infer S } ? { [K in keyof User as K extends keyof S ? K : never]: User[K] } : User;

export class AtrapaKlienta {
  rozłączony = false;
  #wiersze: User[] = [];

  #pasujące(args?: Args): User[] {
    const pasujące = this.#wiersze.filter((u) => Object.entries(args?.where ?? {}).every(([k, v]) => u[k as keyof User] === v));
    const { select } = args ?? {};
    if (!select) return pasujące;
    return pasujące.map((u) => Object.fromEntries(Object.entries(u).filter(([k]) => select[k as keyof User])) as unknown as User);
  }

  user = {
    findMany: async <A extends Args>(args?: A): Promise<Wynik<A>[]> => this.#pasujące(args) as Wynik<A>[],
    findUnique: async <A extends Args>(args: A): Promise<Wynik<A> | null> => (this.#pasujące(args)[0] ?? null) as Wynik<A> | null,
    create: async (args: { data: { email: string; name?: string } }): Promise<User> => {
      if (this.#wiersze.some((u) => u.email === args.data.email)) {
        throw new PrismaClientKnownRequestError('Unique constraint failed', { code: 'P2002', clientVersion: '6' });
      }
      const user = { id: this.#wiersze.length + 1, name: null, ...args.data };
      this.#wiersze.push(user);
      return user;
    },
    delete: async (args: { where: Where }): Promise<User> => {
      const [user] = this.#pasujące(args);
      if (!user) throw new PrismaClientKnownRequestError('Record not found', { code: 'P2025', clientVersion: '6' });
      this.#wiersze.splice(this.#wiersze.indexOf(user), 1);
      return user;
    },
    count: async (): Promise<number> => this.#wiersze.length,
  };

  async $disconnect(): Promise<void> {
    this.rozłączony = true;
  }

  async $transaction(argument: any, _opcje?: unknown): Promise<any> {
    if (typeof argument !== 'function') return Promise.all(argument);
    const kopia = [...this.#wiersze];
    try {
      return await argument(this);
    } catch (błąd) {
      this.#wiersze = kopia;
      throw błąd;
    }
  }
}

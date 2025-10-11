import { randomUUID } from 'crypto';
import { CreateInput, UpdateInput, BaseEntity, User, Department, Doctor, Appointment, Service, BlogPost, Testimonial, Faq, ContactSubmission, Id } from './schema';
import { normalizeUndefinedToNull } from './utils/sanitize';

function nowIso(): string { return new Date().toISOString(); }

export class InMemoryRepository<T extends BaseEntity> {
  private items: Map<Id, T> = new Map();

  constructor(initial: T[] = []) {
    for (const item of initial) {
      this.items.set(item.id, item);
    }
  }

  list(): T[] {
    return Array.from(this.items.values()).map(i => normalizeUndefinedToNull(i));
  }

  getById(id: Id): T | null {
    const found = this.items.get(id) ?? null;
    return found ? normalizeUndefinedToNull(found) : null;
  }

  create(input: CreateInput<T>): T {
    const id = randomUUID();
    const createdAt = nowIso();
    const updatedAt = createdAt;
    const entity = normalizeUndefinedToNull({ id, createdAt, updatedAt, ...(input as object) }) as T;
    this.items.set(id, entity);
    return entity;
  }

  update(id: Id, input: UpdateInput<T>): T | null {
    const existing = this.items.get(id);
    if (!existing) return null;
    const updated: T = normalizeUndefinedToNull({ ...existing, ...(input as object), id, updatedAt: nowIso() }) as T;
    this.items.set(id, updated);
    return updated;
  }

  delete(id: Id): boolean {
    return this.items.delete(id);
  }
}

// Seedable repositories for each entity
export const usersRepo = new InMemoryRepository<User>();
export const departmentsRepo = new InMemoryRepository<Department>();
export const doctorsRepo = new InMemoryRepository<Doctor>();
export const appointmentsRepo = new InMemoryRepository<Appointment>();
export const servicesRepo = new InMemoryRepository<Service>();
export const postsRepo = new InMemoryRepository<BlogPost>();
export const testimonialsRepo = new InMemoryRepository<Testimonial>();
export const faqsRepo = new InMemoryRepository<Faq>();
export const contactsRepo = new InMemoryRepository<ContactSubmission>();

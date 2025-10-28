"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contactsRepo = exports.faqsRepo = exports.testimonialsRepo = exports.postsRepo = exports.servicesRepo = exports.appointmentsRepo = exports.doctorsRepo = exports.departmentsRepo = exports.usersRepo = exports.InMemoryRepository = void 0;
const crypto_1 = require("crypto");
const sanitize_1 = require("./utils/sanitize");
function nowIso() { return new Date().toISOString(); }
class InMemoryRepository {
    constructor(initial = []) {
        this.items = new Map();
        for (const item of initial) {
            this.items.set(item.id, item);
        }
    }
    list() {
        return Array.from(this.items.values()).map(i => (0, sanitize_1.normalizeUndefinedToNull)(i));
    }
    getById(id) {
        const found = this.items.get(id) ?? null;
        return found ? (0, sanitize_1.normalizeUndefinedToNull)(found) : null;
    }
    create(input) {
        const id = (0, crypto_1.randomUUID)();
        const createdAt = nowIso();
        const updatedAt = createdAt;
        const entity = (0, sanitize_1.normalizeUndefinedToNull)({ id, createdAt, updatedAt, ...input });
        this.items.set(id, entity);
        return entity;
    }
    update(id, input) {
        const existing = this.items.get(id);
        if (!existing)
            return null;
        const updated = (0, sanitize_1.normalizeUndefinedToNull)({ ...existing, ...input, id, updatedAt: nowIso() });
        this.items.set(id, updated);
        return updated;
    }
    delete(id) {
        return this.items.delete(id);
    }
}
exports.InMemoryRepository = InMemoryRepository;
// Seedable repositories for each entity
exports.usersRepo = new InMemoryRepository();
exports.departmentsRepo = new InMemoryRepository();
exports.doctorsRepo = new InMemoryRepository();
exports.appointmentsRepo = new InMemoryRepository();
exports.servicesRepo = new InMemoryRepository();
exports.postsRepo = new InMemoryRepository();
exports.testimonialsRepo = new InMemoryRepository();
exports.faqsRepo = new InMemoryRepository();
exports.contactsRepo = new InMemoryRepository();

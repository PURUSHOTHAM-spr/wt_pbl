import express from 'express';
import { InMemoryRepository } from '../storage';
import { BaseEntity, CreateInput, UpdateInput, Id } from '../schema';
import { ok, fail } from '../utils/sanitize';

export function buildCrudRouter<T extends BaseEntity>(
  repo: InMemoryRepository<T>,
  resourceName: string
) {
  const router = express.Router();

  router.get('/', (req, res) => {
    const list = repo.list();
    res.status(200).json(ok(list));
  });

  router.get('/:id', (req, res) => {
    const entity = repo.getById(req.params.id as Id);
    if (!entity) return res.status(404).json(fail(`${resourceName} not found`));
    res.status(200).json(ok(entity));
  });

  router.post('/', (req, res) => {
    const body = (req.body ?? {}) as CreateInput<T>;
    const created = repo.create(body);
    res.status(201).json(ok(created));
  });

  router.put('/:id', (req, res) => {
    const body = (req.body ?? {}) as UpdateInput<T>;
    const updated = repo.update(req.params.id as Id, body);
    if (!updated) return res.status(404).json(fail(`${resourceName} not found`));
    res.status(200).json(ok(updated));
  });

  router.delete('/:id', (req, res) => {
    const success = repo.delete(req.params.id as Id);
    if (!success) return res.status(404).json(fail(`${resourceName} not found`));
    res.status(204).send();
  });

  return router;
}

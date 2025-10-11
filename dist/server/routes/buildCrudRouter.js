"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCrudRouter = buildCrudRouter;
const express_1 = __importDefault(require("express"));
const sanitize_1 = require("../utils/sanitize");
function buildCrudRouter(repo, resourceName) {
    const router = express_1.default.Router();
    router.get('/', (req, res) => {
        const list = repo.list();
        res.status(200).json((0, sanitize_1.ok)(list));
    });
    router.get('/:id', (req, res) => {
        const entity = repo.getById(req.params.id);
        if (!entity)
            return res.status(404).json((0, sanitize_1.fail)(`${resourceName} not found`));
        res.status(200).json((0, sanitize_1.ok)(entity));
    });
    router.post('/', (req, res) => {
        const body = (req.body ?? {});
        const created = repo.create(body);
        res.status(201).json((0, sanitize_1.ok)(created));
    });
    router.put('/:id', (req, res) => {
        const body = (req.body ?? {});
        const updated = repo.update(req.params.id, body);
        if (!updated)
            return res.status(404).json((0, sanitize_1.fail)(`${resourceName} not found`));
        res.status(200).json((0, sanitize_1.ok)(updated));
    });
    router.delete('/:id', (req, res) => {
        const success = repo.delete(req.params.id);
        if (!success)
            return res.status(404).json((0, sanitize_1.fail)(`${resourceName} not found`));
        res.status(204).send();
    });
    return router;
}

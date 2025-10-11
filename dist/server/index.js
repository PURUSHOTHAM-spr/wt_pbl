"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const users_1 = __importDefault(require("./routes/users"));
const departments_1 = __importDefault(require("./routes/departments"));
const doctors_1 = __importDefault(require("./routes/doctors"));
const appointments_1 = __importDefault(require("./routes/appointments"));
const services_1 = __importDefault(require("./routes/services"));
const posts_1 = __importDefault(require("./routes/posts"));
const testimonials_1 = __importDefault(require("./routes/testimonials"));
const faqs_1 = __importDefault(require("./routes/faqs"));
const contacts_1 = __importDefault(require("./routes/contacts"));
const sanitize_1 = require("./utils/sanitize");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok' });
});
app.use('/api/users', users_1.default);
app.use('/api/departments', departments_1.default);
app.use('/api/doctors', doctors_1.default);
app.use('/api/appointments', appointments_1.default);
app.use('/api/services', services_1.default);
app.use('/api/posts', posts_1.default);
app.use('/api/testimonials', testimonials_1.default);
app.use('/api/faqs', faqs_1.default);
app.use('/api/contacts', contacts_1.default);
// 404 handler
app.use((_req, res) => {
    res.status(404).json((0, sanitize_1.fail)('Not Found'));
});
// Error handler
app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json((0, sanitize_1.fail)('Internal Server Error'));
});
const portEnv = process.env.PORT;
const port = portEnv && !Number.isNaN(Number(portEnv)) ? Number(portEnv) : 3000;
if (process.env.NODE_ENV !== 'test') {
    try {
        app.listen(port, () => {
            console.log(`Server listening on http://localhost:${port}`);
        });
    }
    catch (e) {
        console.error('Failed to bind server:', e);
    }
}
exports.default = app;

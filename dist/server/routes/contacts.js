"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const buildCrudRouter_1 = require("./buildCrudRouter");
const storage_1 = require("../storage");
exports.default = (0, buildCrudRouter_1.buildCrudRouter)(storage_1.contactsRepo, 'ContactSubmission');

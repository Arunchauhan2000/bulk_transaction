"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get('/delegator/list', (req, res) => {
    res.send('List of delegator');
});
router.get('/delegator/detail/:id', (req, res) => {
    res.send(`delegator details :  ${req.params.id}`);
});
exports.default = router;

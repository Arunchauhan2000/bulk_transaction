import { Router } from 'express';
const router = Router();

router.get('/delegator/list', (req, res) => {
    res.send('List of delegator');
});

router.get('/delegator/detail/:id', (req, res) => {
    res.send(`delegator details :  ${req.params.id}`);
});



export default router;

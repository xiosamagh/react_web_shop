const Router = require('express');
const router = new Router();

router.post('/', (req, res) => res.json({message: 'create device'}));
router.get('/', (req, res) => res.json({message: 'get all devices'}));
router.get('/:id', (req, res) => res.json({message: 'get one device'}));

module.exports = router;

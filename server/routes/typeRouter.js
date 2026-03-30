const Router = require('express');
const router = new Router();

router.post('/', (req, res) => res.json({message: 'create type'}));
router.get('/', (req, res) => res.json({message: 'get all types'}));

module.exports = router;

const Router = require('express');
const router = new Router();

router.post('/', (req, res) => res.json({message: 'create brand'}));
router.get('/', (req, res) => res.json({message: 'get all brands'}));

module.exports = router;

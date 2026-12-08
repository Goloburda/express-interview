const { Router } = require('express');
const asyncHandler = require('../../utils/asyncHandler');
const controller = require('./users.controller');

const router = Router();

router.get('/', asyncHandler(controller.getUsers));
router.get('/:id', asyncHandler(controller.getUser));
router.post('/', asyncHandler(controller.createUser));
router.put('/:id', asyncHandler(controller.updateUser));
router.delete('/:id', asyncHandler(controller.deleteUser));

module.exports = router;

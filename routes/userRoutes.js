const express = require('express');
const router = express.Router();
const { getUsers, addUser, deleteUser,updateUser } = require('../controllers/userController');

router.get('/', getUsers);      // GET /users
router.post('/', addUser);      // POST /users
router.delete('/:id', deleteUser); // DELETE /users
router.put('/:id', updateUser); // DELETE /users

module.exports = router;

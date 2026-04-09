const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');


router.post("/",userController.addUser);
router.delete("/:id",userController.deleteUser);
router.put("/:id",userController.editUser);
router.get("/",userController.getAllUsers);

module.exports = router;
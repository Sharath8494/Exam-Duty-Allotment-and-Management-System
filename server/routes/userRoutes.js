const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
router.put('/:id/role', userController.updateUserRole);
router.get("/availability/:userId",userController.getAvailabilityByUserId );
router.get("/eligible-users",userController.getEligibleUsersByExamT)
router.get('/test', (req, res) => {
    console.log("Test route hit");
    res.send("Test OK");
  });
  
module.exports = router;


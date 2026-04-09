import { router } from "../core/router.js";
import { getUsers, createUser, updateUser, deleteUser } from "../controllers/userControllers.js";

router.get('/api/users', getUsers);
router.post('/api/users', createUser);
router.put('/api/users/:id', updateUser);
router.delete('/api/users/:id', deleteUser);
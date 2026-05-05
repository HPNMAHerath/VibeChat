import express from 'express';
import { authUser } from '../middleware/authMiddleware.js';
import { acceptFriendRequest, getFriendRequests, getMyFriends, getOutgoingFriendRequests, getRecommendedUsers, sendFriendRequest } from '../controllers/userController.js';

const userRouter = express.Router();

// Protect all routes below with auth middleware
userRouter.use(authUser);

userRouter.get('/', getRecommendedUsers);
userRouter.get('/friends', getMyFriends);
userRouter.post('/friend-request/:id', sendFriendRequest);
userRouter.post('/friend-request/:id/accept', acceptFriendRequest);
userRouter.post('/friend-request', getFriendRequests);
userRouter.post('/friend-request/outgoing', getOutgoingFriendRequests);

export default userRouter;
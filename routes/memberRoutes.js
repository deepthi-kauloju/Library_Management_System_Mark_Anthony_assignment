const express = require('express');
const { getMembers, deleteMember, getMyBorrowedBooks } = require('../controllers/memberController');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);

/**
 * @swagger
 * tags:
 *   name: Members
 *   description: Member management endpoints
 */

/**
 * @swagger
 * /api/members:
 *   get:
 *     summary: Get all registered members
 *     tags: [Members]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Members list returned
 *       403:
 *         description: Access denied
 */
router.get('/', authorizeRoles('librarian'), getMembers);

/**
 * @swagger
 * /api/members/{id}:
 *   delete:
 *     summary: Delete a member account
 *     tags: [Members]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member removed successfully
 *       404:
 *         description: Member not found
 */
router.delete('/:id', authorizeRoles('librarian'), deleteMember);

/**
 * @swagger
 * /api/members/me/books:
 *   get:
 *     summary: Get current member's borrowed books
 *     tags: [Members]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Borrowed books returned
 *       403:
 *         description: Access denied
 */
router.get('/me/books', authorizeRoles('member'), getMyBorrowedBooks);

module.exports = router;

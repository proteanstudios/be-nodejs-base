import express from 'express';
import UserValidation from '../validation/user';
import { controllers } from '../utils/config/di';
import { handleRequest } from '../utils/middleware/request';
import validateSchema from '../utils/middleware/validate';
import { AccountRoleEnum } from '../utils/enum/base';
import { checkPermission } from '../utils/middleware/auth';
import {validateSchemaWithMessage} from '../utils/middleware/validateWithMessage';

const router = express.Router();

//#region createEmployee
/**
 * @openapi
 * /users:
 *   post:
 *     summary: Create a new user with step rules
 *     description: Creates a new user account with associated step rules for workflow management
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - phone
 *               - type
 *               - role
 *               - stepRules
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: "John"
 *                 description: "User's first name"
 *               lastName:
 *                 type: string
 *                 example: "Doe"
 *                 description: "User's last name"
 *               title:
 *                 type: string
 *                 example: "Sales Manager"
 *                 description: "User's job title"
 *               phone:
 *                 type: string
 *                 example: "+1234567890"
 *                 description: "User's phone number"
 *               type:
 *                 type: number
 *                 example: 1
 *                 description: "User type identifier"
 *               dealershipId:
 *                 type: number
 *                 example: 1
 *                 description: "Optional. Dealership ID for the user"
 *               username:
 *                 type: string
 *                 example: "johndoe"
 *                 description: "Optional. Username for login"
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *                 description: "Optional. User's email address"
 *               role:
 *                 type: string
 *                 enum: [00002, 00003]
 *                 example: "00002"
 *                 description: "User's role in the system"
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE]
 *                 example: "ACTIVE"
 *                 description: "Optional. User's status"
 *               stepRules:
 *                 type: array
 *                 description: "Array of step rules defining the user's workflow"
 *                 items:
 *                   type: object
 *                   required:
 *                     - from_dealership_step_id
 *                     - to_dealership_step_id
 *                   properties:
 *                     from_dealership_step_id:
 *                       type: number
 *                       example: 1
 *                       description: "ID of the source dealership step"
 *                     to_dealership_step_id:
 *                       type: number
 *                       example: 2
 *                       description: "ID of the target dealership step"
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "success"
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: number
 *                       example: 1
 *                     firstName:
 *                       type: string
 *                       example: "John"
 *                     lastName:
 *                       type: string
 *                       example: "Doe"
 *                     stepRules:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: number
 *                             example: 1
 *                           from_dealership_step_id:
 *                             type: number
 *                             example: 1
 *                           to_dealership_step_id:
 *                             type: number
 *                             example: 2
 *       400:
 *         description: Invalid input data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 *       500:
 *         description: Internal server error
 */
router.post(
  '/',
  checkPermission(AccountRoleEnum.ADMIN, AccountRoleEnum.ADMIN_DEALERSHIP),
  // validateSchema(UserValidation.createUser),
  validateSchemaWithMessage(UserValidation.createUser),
  handleRequest(controllers.user.createUser)
);
//#endregion createEmployee

//#region getListEmployees
/**
 * @openapi
 * /employees:
 *  get:
 *    summary: Get a list of employees [Admin only] 
 *    description: Get a list of employees include pagination
 *    tags: [Employee]
 *    security:
 *      - bearerAuth: []
 *    parameters:
 *    - in: query
 *      name: page
 *      required: false
 *      schema:
 *        type: integer
 *      description:
 *    - in: query
 *      name: limit
 *      required: false
 *      schema:
 *        type: integer
 *    - in: query
 *      name: sortBy
 *      required: false
 *      schema:
 *        type: string
 *      description: Field needs to be sorted
 *    - in: query
 *      name: sortType
 *      required: false
 *      schema:
 *        type: string
 *      description: Sort in ascending ASC or descending order DESC.
 *    - in: query
 *      name: textSearch
 *      required: false
 *      schema:
 *        type: string
 *      description: Search by username, email, phone.
 *    - in: query
 *      name: role
 *      required: false
 *      schema:
 *        type: string
 *      description: Filter by role ['00002', '00003'].
 *    - in: query
 *      name: status
 *      required: false
 *      schema:
 *        type: string
 *      description: Filter by status ['ACTIVE', 'INACTIVE'].
 *    responses:
 *      200:
 *        description: Get List Employees Success
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/GetListEmployeeSuccess'
 *
 * components:
 *   responses:
 *     GetListEmployeeSuccess:
 *       type: Object
 *       properties:
 *         status:
 *           type: string
 *           example: 'success'
 *         message:
 *           type: string
 *           example: 'Get List Employees Success'
 *         code:
 *           type: string
 *           example: '200'
 *         data:
 *           type: object
 *           properties:
 *             responses:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   role:
 *                     type: string
 *                     example: "00002"
 *                   status:
 *                     type: string
 *                     example: "ACTIVE"
 *                   enrolled:
 *                     type: string
 *                     example: "2024-07-11T17:00:00.000Z"
 *                   firstName:
 *                     type: string
 *                     example: "Tran"
 *                   lastName:
 *                     type: string
 *                     example: "Son"
 *             pagination:
 *               type: object
 *               properties:
 *                 page:
 *                   type: integer
 *                   example: 1
 *                 limit:
 *                   type: integer
 *                   example: 10
 *                 totalItems:
 *                   type: integer
 *                   example: 1
 *                 totalPage:
 *                   type: integer
 *                   example: 1
 */
router.get(
  '/',
  // checkAdminPermission,
  validateSchema(UserValidation.getListUsers),
  checkPermission(AccountRoleEnum.ADMIN, AccountRoleEnum.ADMIN_DEALERSHIP),
  handleRequest(controllers.user.getListUsers)
);
//#endregion getListEmployees

//#region getEmployeeById
/**
 * @openapi
 * /employees/{id}:
 *  get:
 *    summary: Get employee by ID
 *    description: Retrieve an employee by their unique identifier.
 *    tags: [Employee]
 *    security:
 *      - bearerAuth: []
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: integer
 *        description: The unique identifier of the employee.
 *    responses:
 *      200:
 *        description: Get Employee By ID successful
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/GetEmployeeByIdSuccess'
 *      404:
 *        description: Account not found
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/EmployeeNotFound'
 *
 * components:
 *   responses:
 *     GetEmployeeByIdSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: 'success'
 *         message:
 *           type: string
 *           example: 'Employee retrieved successfully'
 *         code:
 *           type: string
 *           example: 13003
 *         data:
 *           type: object
 *           properties:
 *             id:
 *               type: string
 *               example: 1
 *             role:
 *               type: string
 *               example: "00002"
 *             status:
 *               type: string
 *               example: "ACTIVE"
 *             enrolled:
 *               type: string
 *               example: "2024-07-11T17:00:00.000Z"
 *             firstName:
 *               type: string
 *               example: "Tran"
 *             lastName:
 *               type: string
 *               example: "Son"
 *             phoneNumber:
 *               type: string
 *               example: "0912345678"
 *             address:
 *               type: string
 *               example: "Số 1 Đường Hoàng Hoa Thám, Phường Ngọc Hà, Quận Ba Đình, Thành phố Hà Nội"
 *             city:
 *               type: string
 *               example: "Ha noi"
 *     EmployeeNotFound:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: 'error'
 *         message:
 *           type: string
 *           example: 'Account not found'
 *         code:
 *           type: string
 *           example: '404'
 */
router.get('/:id', handleRequest(controllers.user.showById));
//#endregion getEmployeeById

//#region updateEmployeeById
/**
 * @openapi
 * /employees/{id}:
 *  put:
 *    summary: Update employee by ID
 *    description: Update employee information by their unique identifier.
 *    tags: [Employee]
 *    security:
 *      - bearerAuth: []
 *    parameters:
 *      - in: path
 *        name: id
 *        required: true
 *        schema:
 *          type: integer
 *        description: The unique identifier of the employee to update.
 *    requestBody:
 *      required: true
 *      content:
 *        multipart/form-data:
 *          schema:
 *            type: object
 *            properties:
 *              username:
 *                type: string
 *                example: "admin"
 *                description: "Required. The username of the employee."
 *              email:
 *                type: string
 *                example: "admin@gmail.com"
 *                description: "Required. The email of the employee."
 *              file:
 *                type: string
 *                format: binary
 *                in: formData
 *              profile[firstName]:
 *                type: string
 *                example: "Son"
 *              profile[lastName]:
 *                type: string
 *                example: "Tran"
 *    responses:
 *      200:
 *        description: Employee updated successfully
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/UpdateEmployeeByIdSuccess'
 *      404:
 *        description: Employee not found
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/EmployeeNotFound'
 *
 * components:
 *   responses:
 *     UpdateEmployeeByIdSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: 'success'
 *         message:
 *           type: string
 *           example: 'Update Employee By ID successful'
 *         code:
 *           type: integer
 *           example: 13004
 *         data:
 *           type: object
 *           properties:
 *             id:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                   example: "4"
 *                 email:
 *                   type: string
 *                   example: "admin@gmail.com"
 *                 username:
 *                   type: string
 *                   example: "admin"
 *                 role:
 *                   type: string
 *                   example: "00002"
 *                 status:
 *                   type: string
 *                   example: "ACTIVE"
 *                 enrolled:
 *                   type: string
 *                   example: "2024-10-03T15:00:00.000Z"
 *                 firstName:
 *                   type: string
 *                   example: "admin"
 *                 lastName:
 *                   type: string
 *                   nullable: true
 *                 phoneNumber:
 *                   type: string
 *                   nullable: true
 *                 address:
 *                   type: string
 *                   nullable: true
 *                 city:
 *                   type: string
 *                   nullable: true
 *     EmployeeNotFound:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: 'error'
 *         message:
 *           type: string
 *           example: 'Employee not found'
 *         code:
 *           type: string
 *           example: '404'
 */
router.put('/:id',
  validateSchemaWithMessage(UserValidation.updateUser),
  checkPermission(AccountRoleEnum.ADMIN, AccountRoleEnum.ADMIN_DEALERSHIP),
  handleRequest(controllers.user.updateById)
);
//#endregion updateEmployeeById

//#region deleteEmployees
/**
 * @openapi
 * /employees:
 *  delete:
 *    summary: Delete employees by Ids [Admin only] 
 *    description: Delete one or more employees by their unique identifiers.
 *    tags: [Employee]
 *    security:
 *      - bearerAuth: []
 *    requestBody:
 *      required: true
 *      content:
 *        application/json:
 *          schema:
 *            type: object
 *            properties:
 *              ids:
 *                type: array
 *                items:
 *                  type: string
 *                example: ["1", "2"]  # Ví dụ cho IDs cần xóa
 *    responses:
 *      200:
 *        description: Employees deleted successfully
 *        content:
 *          application/json:
 *            schema:
 *               $ref: '#/components/responses/DeleteEmployeesSuccess'
 *
 * components:
 *   responses:
 *     DeleteEmployeesSuccess:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           example: 'success'
 *         message:
 *           type: string
 *           example: 'Employees deleted successfully'
 *         code:
 *           type: integer
 *           example: 13005
 *         data:
 *           type: object
 *           properties:
 *             ids:
 *               type: array
 *               items:
 *                 type: integer
 *               example: [1, 2]  # Ví dụ cho các ID đã được xóa
 */
router.delete('/',
  checkPermission(AccountRoleEnum.ADMIN, AccountRoleEnum.ADMIN_DEALERSHIP),
  validateSchema(UserValidation.deleteUser),
  handleRequest(controllers.user.delete)
);
//#endregion deleteEmployees

export default router;

import {userServiceEmbedded} from "../service/UserServiceEmbedded.js";
import {UserService} from "../service/UserService.js";
import {IncomingMessage, ServerResponse} from "node:http";
import {parsBody} from "../utils/tools.js";
import {User} from "../model/user.js";
import {myLogger} from "../utils/logger.js";

export class UserController {
    constructor(private userService : UserService) {
    }

    async addUser(req: IncomingMessage, res: ServerResponse) {

        try {
            const body = await parsBody(req);
            const result = this.userService.addUser(body as User);
            if(result){
                myLogger.save(`User added: ID ${(body as User).id}, Name: ${(body as User).userName}`);
                res.writeHead(201, {"Content-Type":"text/plain"});
                res.end('User was successfully added');
            } else {
                myLogger.log(`User already exists: ID ${(body as User).id}`);
                res.writeHead(409, {"Content-Type":"text/plain"});
                res.end('User already exists');
            }
        } catch (error) {
            myLogger.toFile(`Error adding user: ${error}`);
            res.writeHead(400, {"Content-TypeError": "text/plain"});
            res.end("Invalid request body");
        }

    }

    getAllUsers(req: IncomingMessage, res: ServerResponse) {
        myLogger.log("Fetching all users");
        const result = this.userService.getAllUsers();
        res.writeHead(200, {"Content-Type": "application/json"});
        res.end(JSON.stringify(result));
    }

    async deleteUser(req: IncomingMessage, res: ServerResponse) {
        const parsedUrl = new URL(req.url!, `https://${req.headers.host}`);
        const userId = parsedUrl.searchParams.get("id");

        if (!userId) {
            myLogger.log("Delete user failed. User ID missing");
            res.writeHead(400, {"Content-Type": "text/plain"});
            res.end("User Id is required");
            return;
        }

        const result = this.userService.removeUser(Number(userId));
        if (result) {
            myLogger.save(`User deleted ID: ${userId}`);
            res.writeHead(200, {"Content-Type": "text/plain"});
            res.end(JSON.stringify(result));
        } else {
            myLogger.log(`User not found for deletion ID: ${userId}`);
            res.writeHead(404, {"Content-Type": "text/plain"});
            res.end("User not found");
        }
    }

    async updateUser(req: IncomingMessage, res: ServerResponse) {
        try {
            const body = await parsBody(req) as User;
            const result = this.userService.updateUser(body.id, body.userName);

            if (result) {
                myLogger.save(`User updated ID: ${body.id}, New Name: ${body.userName}`);
                res.writeHead(200, {"Content-Type": "text/plain"});
                res.end("User successfully updated");
            } else {
                myLogger.log(`User not found for update: ID ${body.id}`);
                res.writeHead(404, {"Content-Type": "text/plain"});
                res.end("User not found");
            }
        } catch (error) {
            myLogger.toFile(`Error updating user ${error}`);
            res.writeHead(400, {"Content-Type": "text/plain"});
            res.end("Invalid request body");
        }
    }

    getUserById(req: IncomingMessage, res: ServerResponse) {
        const parsedUrl = new URL(req.url!, `https://${req.headers.host}`);
        const userId = parsedUrl.searchParams.get("id");

        if (!userId) {
            res.writeHead(400, {"Content-Type": "text/plain"});
            res.end("User ID is required");
            return;
        }

        const result = this.userService.getUserById(Number(userId));
        if (result) {
            myLogger.log(`User fetched ID: ${userId}`);
            res.writeHead(200, {"Content-Type": "text/plain"});
            res.end(JSON.stringify(result));
        } else {
            myLogger.log(`User not found: ID ${userId}`);
            res.writeHead(404, {"Content-Type": "text/plain"});
            res.end("User not found");
        }
    }

    getLogs(req: IncomingMessage, res: ServerResponse) {
        myLogger.log("Fetching logs");
        const logs = myLogger.getLogArray();
        res.writeHead(200, {"Content-Type": "text/plain"});
        res.end(JSON.stringify(logs));
    }
}

export const userControllerEmbedded = new UserController(userServiceEmbedded)
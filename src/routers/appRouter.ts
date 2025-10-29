import {IncomingMessage, ServerResponse} from "node:http";
import {userControllerEmbedded} from "../controllers/UserController.js";
import { myLogger } from "../utils/logger.js";

export const appRouter =
    async (req: IncomingMessage, res: ServerResponse) => {
        const {url, method} = req;
        const parsedUrl = new URL(url!, `http://${req.headers.host}`);
        console.log(parsedUrl)
        const controller = userControllerEmbedded;

        myLogger.log(`Request: ${method} ${parsedUrl.pathname}`);

        switch (parsedUrl.pathname + method) {
            case "/api/users" + 'POST': {
                await controller.addUser(req, res);
                break;
            }
            case "/api/users" + "GET": {
                await controller.getAllUsers(req,res);
                break;
            }
            case "/api/users" + "DELETE": {
                await controller.deleteUser(req, res);
                break;
            }
            case "/api/users" + "PUT": {
                await controller.updateUser(req, res);
                break;
            }
            case "/api/user" + "GET": {
                controller.getUserById(req, res);
                break;
            }
            case "/logger" + "GET": {
                controller.getLogs(req, res);
                break;
            }
            default: {
                myLogger.log(`Route not found: ${method} ${parsedUrl.pathname}`);
                res.writeHead(404, {"Content-Type": "text/plain"});
                res.end("Page not found")
            }
        }
    }
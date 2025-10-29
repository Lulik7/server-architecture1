import {UserService} from "./UserService.js";
import {User} from "../model/user.js";

export class UserServiceEmbedded implements UserService{
    private users: User[] = [{id:7, userName:"Bond"}];

    addUser(user: User): boolean {
        if(this.users.find(u => u.id === user.id))
            return false;
        this.users.push(user);
        return true;
    }

    getAllUsers(): User[] {
        return [...this.users];
    }

    getUserById(userId: number): User {
        const user = this.users.find(u => u.id === userId);
        if (!user) throw new Error("User not found");
        return user;
    }

    removeUser(userId: number): User {
        const userIndex = this.users.findIndex(u => u.id === userId);
        if (userIndex === -1) throw new Error("User not found");

        const removedUser = this.users[userIndex];
        this.users.splice(userIndex, 1);
        return removedUser;
    }

    updateUser(userId: number, newName: string): boolean {
        const user = this.users.find(u => u.id === userId);
        if (!user) return false;

        user.userName = newName;
        return true;
    }
}

export const userServiceEmbedded = new UserServiceEmbedded();
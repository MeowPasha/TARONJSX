import { unknownUser, type User } from "../types/User.interface";
import { useLocalStorage } from "./UseLocalStorage";


const localUserKey = "key_local_user";
/**
 * Custom hook to manage the state of a user object in page memory.
 * 
 * @param inital - Initial value for the user, defaults to anunknownUser object.
 * @returns A tuple containing the current user and a function to update it.
 */
export function useLocalUser(): [User, (value: User) => void] {
    const [user, setUser] = useLocalStorage<User>(localUserKey, unknownUser);
    return [user, setUser];
}
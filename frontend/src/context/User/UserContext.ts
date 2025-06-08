import { createContext } from "react";
import type { User } from "./User.ts";

export const CurrentUserContext = createContext<User | undefined>(undefined);
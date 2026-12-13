import { getCollection } from "@/core/firebase/firebase.firestore";
import type { UsuarioDocument } from "@/core/types";

export const getUsers = () => getCollection<UsuarioDocument>("usuario");

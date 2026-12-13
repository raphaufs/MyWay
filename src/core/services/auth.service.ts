import { loginWithEmailAndPassword } from "@/core/firebase/firebase.auth";

class AuthService {
    async login(email: string, password: string): Promise<boolean> {
        await loginWithEmailAndPassword(email, password);
        return true;
    }
}

export default new AuthService();

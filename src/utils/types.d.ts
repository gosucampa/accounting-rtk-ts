export interface UserData {
    login: string;
    lastName: string;
    firstName: string;
}

export interface UserProfile extends UserData {
    roles: string[];
}

export interface UserRegister extends UserData {
    password: string;
}

export type UserUpdate = Omit<UserData, 'login'>;
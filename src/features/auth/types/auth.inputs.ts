export interface LoginInput {
  username: string;
  password: string;
}

export interface RegisterInput {
  account: { username: string; password: string; email: string };
  student: {
    name: string;
    school: string;
    class: string;
    phone?: string;
    address: string;
    previousEnglishScore: number;
    parentName: string;
    parentPhone: string;
    parentEmail?: string;
  };
}

export interface ChangePasswordInput {
  oldPassword: string;
  newPassword: string;
}

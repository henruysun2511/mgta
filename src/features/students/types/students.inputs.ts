export interface ProfileInput {
  name: string;
  school: string;
  class: string;
  phone?: string;
  address: string;
  image: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
}

export type AdminStudentInput = Partial<
  Pick<
    ProfileInput,
    "name" | "school" | "address" | "parentName" | "parentPhone"
  >
>;

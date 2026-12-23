import type {
  Page,
  Exercise,
  ExercisePaper,
  Attempt,
  Result,
  DeleteResult,
  ListParams,
} from "@/types/domain";
import type { ExerciseInput, SubmitInput } from "@/types/inputs";
import http from "@/lib/http";

const adminPrefix = "admin/exercise";
const clientPrefix = "exercise";

const exerciseService = {
  // Admin
  getExercises: (params: ListParams = {}) =>
    http.get<{ exercises: Page<Exercise> }>(`${adminPrefix}/exercises`, {
      params,
    }),
  getExerciseDetailAdmin: (id: string) =>
    http.get<{ exercise: Exercise }>(`${adminPrefix}/${id}`),
  getResultsAdmin: (params: ListParams = {}) =>
    http.get<{ results: Page<Result> }>(`${adminPrefix}/results`, { params }),
  createExercise: (data: ExerciseInput) =>
    http.post<Exercise>(adminPrefix, data),
  updateExercise: (id: string, data: ExerciseInput) =>
    http.patch<Exercise>(`${adminPrefix}/${id}`, data),
  deleteExercise: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/${id}`),
  deleteResultAdmin: (id: string) =>
    http.delete<DeleteResult>(`${adminPrefix}/result/${id}`),

  // Client
  getExerciseDetailClient: (id: string) =>
    http.get<ExercisePaper>(`${clientPrefix}/${id}`),
  getResultsClient: (params: ListParams = {}) =>
    http.get<{ results: Page<Result> }>(`${clientPrefix}/results`, { params }),
  getResultDetailClient: (id: string) =>
    http.get<Result>(`${clientPrefix}/result/${id}`),
  getRanking: (exerciseId: string, params: ListParams = {}) =>
    http.get<Result[]>(`${clientPrefix}/ranking/${exerciseId}`, { params }),
  startExercise: (id: string) =>
    http.post<Attempt>(`${clientPrefix}/start/${id}`, {}),
  saveDraft: (id: string, data: SubmitInput) =>
    http.patch<null>(`${clientPrefix}/draft/${id}`, data),
  submitExercise: (id: string, data: SubmitInput) =>
    http.post<Result>(`${clientPrefix}/submit/${id}`, data),
};

export default exerciseService;

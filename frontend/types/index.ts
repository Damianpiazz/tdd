export type Nullable<T> = T | null;

export interface AsyncResult<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
}

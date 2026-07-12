
export type Guid =
  `${string}-${string}-${string}-${string}-${string}`;

export interface CourseData {
    title:string;
    description:string;
    userId: Guid;
}
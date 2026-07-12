export type VideoDto = {
    id: string;
    title: string;
    description: string;
    status: string;
    createdAt: Date;
    streamUrl:string;
}

export type VideoDetailDto = {
    titleCourse:string;
    items: Array<{ id:string, title:string, streamUrl:string }>
};
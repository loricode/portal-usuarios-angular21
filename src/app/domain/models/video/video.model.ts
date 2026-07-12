export type VideoModel = {
    id: string;
    title: string;
    description: string;
    status: string;
    createdAt: Date;
    streamUrl:string;

}

export type VideoItem = Omit<VideoModel, "status" | "createdAt" | "description">;

export type VideoDetailModel = {
    titleCourse:string;
    items: Array<VideoItem>
};

  
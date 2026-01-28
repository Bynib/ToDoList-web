export interface Item {
    id: number;
    title: string;
    description: string;
    isDone: boolean;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
}
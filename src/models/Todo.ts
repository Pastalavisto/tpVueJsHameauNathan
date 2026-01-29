export default class Todo {
    id: number;
    title: string;
    done: boolean;
    editing: boolean;
    constructor(title: string) {
        this.id = Date.now();
        this.title = title;
        this.done = false;
        this.editing = false;
    }
}
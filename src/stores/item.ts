import { defineStore } from "pinia";
import { ref } from "vue";
import { type Item } from "../models/item";

export const useItemStore = defineStore("item", () => {
    const items = ref<Item[]>([]);
    const item = ref<Item>();

    const fetchItems = async () => {
        const res = await fetch("https://localhost:7277/api/ToDoList");
        const data = await res.json();
        items.value = data;
        console.log("data: ", data);
    }

    const fetchItem = async(id:string)=>{
        const res = await fetch(`https://localhost:7277/api/ToDoList/${id}`)
        const data = await res.json();
        item.value = data;
    }

    const AddItem = async (item: Partial<Item>)=>{
        const res = await fetch("https://localhost:7277/api/ToDoList", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(item)
        });
        const data = await res.json();
        items.value.push(data);
    }

    const UpdateItem = async (item: Partial<Item>) =>{
        const res = await fetch(`https://localhost:7277/api/ToDoList/${item.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(item)
        });
        const data = await res.json();
        items.value = items.value.map(i => i.id === data.id ? data : i);
    }

    const CheckItem = async (id:string)=>{
        const res = await fetch(`https://localhost:7277/api/ToDoList/done/${id}`,{
            method: "PUT"
        });
        const data = await res.json();
        items.value = items.value.map(i => i.id === data.id ? data : i);
    }

    const DeleteItem = async (id:string)=>{
        const res = await fetch(`https://localhost:7277/api/ToDoList/${id}`,{
            method: "DELETE"
        });
        const data = await res.json();
        items.value = items.value.filter(i => i.id !== data.id);
    }

    return { fetchItems, items, AddItem, item, fetchItem, UpdateItem, CheckItem, DeleteItem };

})
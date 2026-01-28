<script setup lang="ts">
import { useItemStore } from '@/stores/item';
import { onBeforeMount, ref } from 'vue';
import router from '@/router';

const itemStore = useItemStore();

const title = ref("");
const description = ref("");

const AddItem = async () => {
    await itemStore.AddItem({title: title.value, description: description.value});
}

const GoToUpdate = (id: number) => {
    router.push({name: "update", params: {id:id}});
}

const CheckItem = async (id: number) => {
    await itemStore.CheckItem(id.toString());
}

const DeleteItem = async (id:number)=>{
    await itemStore.DeleteItem(id.toString());
}

onBeforeMount(async() => {
    await itemStore.fetchItems();    
})


</script>
<template>
    <div class="w-screen h-screen flex flex-col justify-center items-center text-black">
        <table class="w-1/2">
            <tr>
                <td>Title</td>
                <td>Description</td>
                <td>Status</td>
                <td>Action</td>
            </tr>
            <tr v-for="item in itemStore.items">
                <td>{{ item.title }}</td>
                <td>{{ item.description }}</td>
                <td>{{ item.isDone }}</td>
                <td class="flex gap-4">
                    <button @click="GoToUpdate(item.id)">Update</button>
                    <button @click="CheckItem(item.id)">Check</button>
                    <button @click="DeleteItem(item.id)">Delete</button>
                </td>
            </tr>
        </table>
        <div>
            <p>Title</p>
            <input type="text" v-model="title">
            <p>Description</p>
            <input type="text"v-model="description">
            <button @click="AddItem">Add</button>
        </div>
    </div>
</template>
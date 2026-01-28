<script setup lang="ts">
import { useItemStore } from '@/stores/item';
import { onBeforeMount, ref } from 'vue';
import { useRoute } from 'vue-router';
import router from '@/router';

const itemStore = useItemStore();

const route = useRoute();
const id = route.params.id;

const title = ref("");
const description = ref("");

const UpdateItem = async () => {
    await itemStore.UpdateItem({id: Number(id),title: title.value, description: description.value});
    router.push("/");
}

onBeforeMount(async() => {
    await itemStore.fetchItem(id?.toString()!); 
    title.value = itemStore.item?.title ?? "";
    description.value = itemStore.item?.description ?? "";

})


</script>
<template>
    <div class="w-screen h-screen flex flex-col justify-center items-center text-black">
        <div>
            <p>Title</p>
            <input type="text" v-model="title" >
            <p>Description</p>
            <input type="text"v-model="description">
            <button @click="UpdateItem">Update</button>
        </div>
    </div>
</template>
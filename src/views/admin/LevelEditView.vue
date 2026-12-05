<script setup lang="ts">
import { useRoute,useRouter } from 'vue-router';
import {computed,onMounted} from 'vue';
import { ref } from 'vue';
import LevelService from '@/services/LevelService';
import type { LevelDTO } from '@/types/level';
import type { LevelBenefitDTO } from '@/types/level';
import type { LevelServiceItemDTO } from '@/types/level';
const route = useRoute()
const router = useRouter()

async function reloadLevel(){
    const response = await LevelService.getLevel(Number(route.params.id))
    level.value = response.data
    
}

onMounted(async()=>{
    await reloadLevel()
    if(level.value){
        form.value={...level.value}
    }
})
const level = ref<LevelDTO | null>(null)
const emptyLevel: LevelDTO ={
    id:0, name:'',passScore: 0, description:'',  benefits: [], serviceItems: []
} 
const form = ref<LevelDTO>({...emptyLevel})
async function saveLevel(){
    await LevelService.updateLevel(form.value)
    backToDetail()
}
function backToDetail(){
    router.push({name:'admin-level',params:{id: route.params.id}})
}

const newBenefit = ref({ title: '', description: '' })
async function addNewBenefit(){
    await LevelService.addBenefit(Number(route.params.id),
    newBenefit.value.title, 
    newBenefit.value.description)
    newBenefit.value.title = ''
    newBenefit.value.description = ''
    await reloadLevel()
}
async function saveBenefit(benefit: LevelBenefitDTO){
    await LevelService.updateBenefit(benefit)
    await reloadLevel()
}
async function removeBenefit(id: number){
    await LevelService.deleteBenefit(id)
    await reloadLevel()
}

const newServiceItem = ref({ name: '', description: '' })
async function addNewServiceItem(){
    await LevelService.addServiceItem(Number(route.params.id),
    newServiceItem.value.name, 
    newServiceItem.value.description)
    newServiceItem.value.name = ''
    newServiceItem.value.description = ''
    await reloadLevel()
}
async function saveServiceItem(serviceItem: LevelServiceItemDTO){
    await LevelService.updateServiceItem(serviceItem)
    await reloadLevel()
}
async function removeServiceItem(id: number){
    await LevelService.deleteServiceItem(id)
    await reloadLevel()
}

</script>
<template>
    <div class="px-10 pt-3">
        <div v-if="level">
            <h1 class="text-white text-2xl">Edit {{ level.name }}</h1>
            <div class="bg-zinc-900 p-6 space-y-4 mt-6 border border-zinc-800 rounded-xl">
                <div class="flex items-center">
                    <span class="text-zinc-400 w-32">Name</span>
                    <input type="text" v-model="form.name" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                </div>

                <div class="flex items-center">
                    <span class="text-zinc-400 w-32">Pass Score</span>
                    <input class="bg-zinc-950 border border-zinc-700 px-3 py-2 text-white hover:border-zinc-500 rounded-xl outline-none" type="number" v-model.number="form.passScore"/>
                </div>

                <div class="flex items-center">
                    <span class="text-zinc-400 w-32">Description</span>
                    <textarea class="bg-zinc-950 border border-zinc-700 px-3 py-2 text-white  hover:border-zinc-500 rounded-xl outline-none" v-model="form.description"></textarea>
                </div>
                
                <div class="flex gap-3 pt-4">
                        <button class="px-5 py-2 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl" @click="saveLevel">Save</button>
                        <button class="px-5 py-2 bg-zinc-800 text-white hover:bg-zinc-700 font-medium rounded-xl" @click="backToDetail">Cancel</button>
                    </div>
            </div>
            <div class="bg-zinc-900 p-6 space-y-4 mt-6 border border-zinc-800 rounded-xl">
                <h2 class="text-white text-lg">Benefits</h2>
                <div v-for="b in level.benefits" :key="b.id" class="flex items-center gap-3">
                    <input type="text" v-model="b.title" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <input type="text" v-model="b.description" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <button class="px-3 py-1 bg-red-600 text-white hover:bg-red-500 font-medium rounded-xl" @click="removeBenefit(b.id)">Delete</button>
                    <button class="px-3 py-1 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl" @click="saveBenefit(b)">Save</button>
                </div>
                <div class="flex items-center gap-3 pt-4">
                    <input type="text" v-model="newBenefit.title" placeholder="New benefit title" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <input type="text" v-model="newBenefit.description" placeholder="New benefit description" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <button class="px-3 py-1 bg-green-600 text-white hover:bg-green-500 font-medium rounded-xl" @click="addNewBenefit">Add Benefit</button>
                </div>
                
                <h2 class="text-white text-lg">Service Items</h2>
                <div v-for="si in level.serviceItems" :key="si.id" class="flex items-center gap-3">
                    <input type="text" v-model="si.name" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <input type="text" v-model="si.description" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <button class="px-3 py-1 bg-red-600 text-white hover:bg-red-500 font-medium rounded-xl" @click="removeServiceItem(si.id)">Delete</button>
                    <button class="px-3 py-1 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl" @click="saveServiceItem(si)">Save</button>
                </div>
                <div class="flex items-center gap-3 pt-4">
                    <input type="text" v-model="newServiceItem.name" placeholder="New service item name" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <input type="text" v-model="newServiceItem.description" placeholder="New service item description" class="bg-zinc-950 border border-zinc-700 px-3 py-1.5 text-white hover:border-zinc-500 rounded-xl outline-none"/>
                    <button class="px-3 py-1 bg-green-600 text-white hover:bg-green-500 font-medium rounded-xl" @click="addNewServiceItem">Add Service Item</button>
                </div>
            </div>
        </div>
        <div v-else>
            <h1 class="text-white text-2xl">Level not found</h1>
        </div>
        
    </div>
</template>
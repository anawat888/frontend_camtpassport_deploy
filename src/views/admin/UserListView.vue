<script setup lang="ts">
import {useRoute,useRouter} from 'vue-router'
import {computed, onMounted,ref,watchEffect } from 'vue'
import paginationNav from '@/components/PaginationNav.vue'
import UserCard from '@/components/UserCard.vue'
import AdminUserService from '@/services/AdminUserService'
import type { UserDTO } from '@/types/user'




const route = useRoute();
const router = useRouter();

const isLoading = ref(false)

const props = defineProps({
    page: {
        type: Number,
        required: true,
    },
})
const perPage = 5
const users = ref<UserDTO[]>([])
const totalUsers = ref(0)

onMounted(() => {
    watchEffect(() => {
        isLoading.value = true
        AdminUserService.getUsers(
            perPage,
            props.page,
            (route.query.search as string) || '',
            (route.query.province as string) || '',
            (route.query.level as string) || '',
        )
            .then((response) => {
                users.value = response.data
                totalUsers.value = Number(response.headers['x-total-count'])
                isLoading.value = false
            })
            .catch((error) => {
                console.error('There was an error!', error)
            })
    })
})
const search = ref((route.query.search as string) || '')
const level=ref((route.query.level as string) ||'')
const province= ref((route.query.province as string)||'')

const provinces = ['Chiang Mai', 'Bangkok', 'Phuket', 'Khon Kaen', 'Songkhla', 'Nakhon Ratchasima']


function updateFilter(){
    const query: Record<string,any>={page:1}
    if (search.value) query.search = search.value
    if (level.value) query.level=level.value
    if (province.value) query.province=province.value
    router.push({query})
}

const totalPage = computed(() => Math.ceil(totalUsers.value / perPage) || 1);

function goToUser(id: number){
    router.push({name:'admin-user',params:{id}});
}

</script>
<template>
    <div class="px-10 pt-3">
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-white text-2xl">Users</h1>
            <div class="text-zinc-400">{{totalUsers}} Users</div>
        </div>

        <div class="flex gap-2 items-center">
            <div class="bg-zinc-900 border border-zinc-700 hover:border-zinc-500 rounded-xl  px-3 py-2 flex-1">
                <input v-model.lazy="search" @keyup.enter="updateFilter" type="text" placeholder="Search users..." class="bg-transparent text-zinc-100 placeholder:text-zinc-500 w-full outline-none" />
                
            </div>
            
            <select v-model="level" @change="updateFilter" class="w-48 bg-zinc-900 border border-zinc-700  px-3 py-2 text-white hover:border-zinc-500 rounded-xl">
                <option value="">Level</option>
                <option value="1">Level 1</option>
                <option value="2">Level 2</option>
                <option value="3">Level 3</option>
                <option value="4">Level 4</option>
            </select>

            <select v-model="province" @change="updateFilter" class="w-48 bg-zinc-900 border border-zinc-700  px-3 py-2 text-white hover:border-zinc-500 rounded-xl">
                <option value="">All Province</option>
                <option v-for="prov in provinces" :key="prov" :value="prov">{{ prov }}</option>
            </select>
        
        </div>
        <div class="bg-zinc-900 mt-6 overflow-hidden">
            <table class="w-full">
                <thead class="bg-black">
                    <tr>
                        <th class="px-4 py-3 text-zinc-400 text-left">Name</th>
                        <th class="px-4 py-3 text-zinc-400 text-left">Level</th>
                        <th class="px-4 py-3 text-zinc-400 text-left">Province</th>
                        <th class="px-4 py-3 text-zinc-400 text-left">Status</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-zinc-800">
                    <tr v-if = "isLoading">
                        <td colspan="4" class="px-4 py-10 text-center text-zinc-500">Loading users...</td>
                    </tr>
                    <tr v-else-if="totalUsers === 0">
                        <td colspan="4" class="px-4 py-10 text-center text-zinc-500">
                            No users found.
                        </td>
                    </tr>
                    <template v-else>
                        <UserCard v-for="user in users" :key="user.id" :user="user" @select="goToUser"> 
                        </UserCard>
                    </template>
                    
                </tbody>
            </table>

        </div>
        <paginationNav v-if="!isLoading && totalUsers > 0" :currentPage="props.page" :totalPages="totalPage"/>

    </div>

    

</template>

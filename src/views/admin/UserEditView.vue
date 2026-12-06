<script setup lang="ts">

import  { useUserStore } from '@/stores/user';
import type { UserDTO } from '@/types/user';
import { useRouter } from 'vue-router';
import AdminUserService from '@/services/AdminUserService';
const userStore = useUserStore();
const router = useRouter();
import { useForm, useField } from 'vee-validate';
import * as yup from 'yup';
import BaseSelect from '@/components/BaseSelect.vue';

const emptyUser: UserDTO = {
    id: 0,
    username:'',
    name: '',
    surname:'',
    email:'',
    level: 1,
    province: '',
    status: 'Active',
    image:'',
    levelName:'',
    roles: [],

}

const user = userStore.currentUser ? {...userStore.currentUser} : {...emptyUser};
const levelOptions = [
    { id: 1, name: 'Level 1' },
    { id: 2, name: 'Level 2' },
    { id: 3, name: 'Level 3' },
    { id: 4, name: 'Level 4' },
]
const statusOptions = [
    { id: 'Active', name: 'Active' },
    { id: 'Inactive', name: 'Inactive' },
]

const validationSchema = yup.object({
    name: yup.string().required('Name is required'),
    surname: yup.string().required('Surname is required'),
    email: yup.string()
        .required('Email is required')
        .email('Email must be a valid email address'),
    province: yup.string().required('Province is required'),
    level: yup.mixed().required('Level is required'),
    status: yup.mixed().required('Status is required'),
})

const { errors, handleSubmit } = useForm({
    validationSchema,
    initialValues: {
        name: user.name,
        surname: user.surname,
        email: user.email,
        province: user.province,
        level: user.level,
        status: user.status,
    },
})

const { value: name } = useField<string>('name')
const { value: surname } = useField<string>('surname')
const { value: email } = useField<string>('email')
const { value: province } = useField<string>('province')
const { value: level } = useField<number>('level')
const { value: status } = useField<string>('status')

const saveUser = handleSubmit(async (values) => {
    await AdminUserService.updateUser(user.id, values.name, values.surname, values.email, values.province, values.level);
    const response = await AdminUserService.updateStatus(user.id, values.status === 'Active');
    userStore.setCurrentUser(response.data);
    router.push({name:'admin-user-info'});
})
const cancelEdit = () => {
    router.push({name:'admin-user-info'});
}


</script>

<template>
    <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Name:</span>
                <input type="text" v-model="name" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none"/>
            </div>
            <p v-if="errors.name" class="text-red-500 text-sm mt-1 ml-32">{{ errors.name }}</p>
        </div>
        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Surname:</span>
                <input type="text" v-model="surname" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none"/>
            </div>
            <p v-if="errors.surname" class="text-red-500 text-sm mt-1 ml-32">{{ errors.surname }}</p>
        </div>
        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Email:</span>
                <input type="text" v-model="email" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none"/>
            </div>
            <p v-if="errors.email" class="text-red-500 text-sm mt-1 ml-32">{{ errors.email }}</p>
        </div>

        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Level</span>
                <select v-model.number="level" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none">
                    <option value="1" class="text-white">Level 1</option>
                    <option value="2" class="text-white">Level 2</option>
                    <option value="3" class="text-white">Level 3</option>
                    <option value="4" class="text-white">Level 4</option>
                </select>
            </div>
            <p v-if="errors.level" class="text-red-500 text-sm mt-1 ml-32">{{ errors.level }}</p>
        </div>

        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Province:</span>
                <input type="text" v-model="province" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none"/>
            </div>
            <p v-if="errors.province" class="text-red-500 text-sm mt-1 ml-32">{{ errors.province }}</p>
        </div>

        <div>
            <div class="flex items-center">
                <span class="text-zinc-400 w-32">Status:</span>
                <select v-model="status" class="bg-zinc-950 border border-zinc-700 hover:border-zinc-500 rounded-xl px-3 py-1.5 outline-none">
                    <option value="Active" class="text-white">Active</option>
                    <option value="Inactive" class="text-white">Inactive</option>
                </select>
            </div>
            <p v-if="errors.status" class="text-red-500 text-sm mt-1 ml-32">{{ errors.status }}</p>
        </div>
        <div class="flex gap-3 pt-4">
            <button class="px-5 py-2 bg-blue-600 text-white hover:bg-blue-500 font-medium rounded-xl" @click="saveUser">Save</button>
            <button class="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl" @click="cancelEdit">Cancel</button>

        </div>




    </div>
</template>
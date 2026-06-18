<template>
    <div class="h-screen flex justify-center items-center">
        <div class="hidden md:block lg:w-1/3 bg-white h-full auth-background rounded-tr-lg rounded-br-lg"></div>
        <div class="w-auto md:w-2/4 lg:w-2/3 flex justify-center items-center">
            <div class="w-full lg:w-1/2 px-10 lg:px-0">
                <h2 class="font-normal mb-6 text-3xl text-white">
                    Sign Up Account
                </h2>
                <div class="mb-6">
                    <div class="mb-4">
                        <label class="font-normal text-lg text-white block mb-3">Full Name</label>
                        <input v-model="form.name" type="text"
                            class="auth-form focus:outline-none focus:bg-purple-hover focus:shadow-outline focus:border-purple-hover-stroke focus:text-gray-100"
                            placeholder="Write Your Name Here" />
                    </div>
                </div>
                <div class="mb-6">
                    <div class="mb-4">
                        <label class="font-normal text-lg text-white block mb-3">Occupation</label>
                        <input v-model="form.occupation" type="text"
                            class="auth-form focus:outline-none focus:bg-purple-hover focus:shadow-outline focus:border-purple-hover-stroke focus:text-gray-100"
                            placeholder="Write your occupation here" />
                    </div>
                </div>
                <div class="mb-6">
                    <div class="mb-4">
                        <label class="font-normal text-lg text-white block mb-3">Email Address</label>
                        <input v-model="form.email" type="email"
                            class="auth-form focus:outline-none focus:bg-purple-hover focus:shadow-outline focus:border-purple-hover-stroke focus:text-gray-100"
                            placeholder="Write your email address here" />
                    </div>
                </div>
                <div class="mb-6">
                    <div class="mb-4">
                        <label class="font-normal text-lg text-white block mb-3">Password</label>
                        <div class="relative">
                            <input @keyup.enter="handleRegister" v-model="form.password" :type="showPassword ? 'text' : 'password'"
                                class="auth-form focus:outline-none focus:bg-purple-hover focus:shadow-outline focus:border-purple-hover-stroke focus:text-gray-100"
                                placeholder="Type your password here" />

                            <button type="button" @click="showPassword = !showPassword"
                                class="absolute right-3 top-1/2 -translate-y-1/2">
                                <span v-if="showPassword"><img src="/seen-pw.png" alt="" class="w-5 h-5"></span>
                                <span v-else><img src="/unseen-pw.png" alt="" class="w-5 h-5"></span>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="mb-6">
                    <div class="mb-4">
                        <button @click="handleRegister"
                            class="block w-full bg-orange-button hover:bg-green-button text-white font-semibold px-6 py-4 text-lg rounded-full">
                            Continue Sign Up
                        </button>
                    </div>
                </div>
                <div class="text-center">
                    <p class="text-white text-md">
                        Already have account?
                        <nuxt-link to="/login" class="no-underline text-orange-button">Sign In</nuxt-link>.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'auth',
    middleware: 'guest'
})
const form = reactive({
    name: '',
    email: '',
    password: '',
    occupation: ''
})

const { fetch: refreshSession } = useUserSession()
const handleRegister = async () => {
    try {
        await $fetch('/api/auth/register', {
            method: 'POST',
            body: form
        })

        await refreshSession()
        navigateTo('/upload')

    } catch (error) {
        console.error('Register gagal:', error)
    }
}

const showPassword = ref(false)
</script>

<style scoped>
.auth-background {
    background-image: url("/sign-up-background.jpg");
    background-position: center;
    background-size: cover;
}
</style>
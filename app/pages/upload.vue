<script setup>
const { session } = useUserSession()
definePageMeta({
    layout: 'auth',
    middleware: 'auth'
})

const form = reactive({
    url: '/avatar.jpg',
    selectedFile: undefined
})

const handleFileChange = async (event) => {
    const file = event.target.files[0]

    if (file) {
        form.url = URL.createObjectURL(file)
        form.selectedFile = file
    }
}

const handleUpload = async () => {
    const formData = new FormData()
    formData.append('avatar', form.selectedFile)
    try {
        await $fetch('/api/user/upload-avatar', {
            method: 'POST',
            body: formData
        })

        navigateTo('/register-success')

    } catch (error) {
        console.error('Upload avatar gagal:', error)
    }
}

</script>
<template>
    <div class="container mx-auto h-screen flex justify-center items-center">
        <div class="w-full lg:w-1/3 px-10 lg:px-0">
            <div class="flex justify-center items-center mx-auto mb-4 w-40">
                <div class="relative">
                    <div class="cursor-pointer" @click="$refs.fileInput.click()">
                        <img :src="form.url" alt="" class="rounded-full border-white border-4" />
                        <img src="/icon-avatar-add.svg" alt="" class="absolute right-0 bottom-0 pb-2" />
                        <input type="file" ref="fileInput" @change="handleFileChange" class="hidden" accept="image/*" />
                    </div>
                </div>
            </div>
            <h2 class="font-normal mb-3 text-3xl text-white text-center">
                Hi, {{ session.user.name }}
            </h2>
            <p class="text-white text-center font-light">
                Please upload your selfie
            </p>
            <div class="mb-4 mt-6">
                <div class="mb-3">
                    <button @click="handleUpload" :disabled="form.selectedFile == undefined" :class="form.selectedFile == undefined ? 'opacity-50 cursor-not-allowed' : ''"
                        class="block w-full bg-orange-button hover:bg-green-button text-white font-semibold px-6 py-4 text-lg rounded-full">
                        Sign Up Now
                    </button>
                </div>
            </div>
            <div>
                <div class="mb-4">
                    <button @click="$router.push({ path: '/register-success' })"
                        class="block w-full bg-transparent border-white border hover:bg-white hover:bg-opacity-25 text-white font-light px-6 py-4 text-lg rounded-full">
                        Skip
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
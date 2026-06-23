<script setup>
definePageMeta({
    middleware: 'auth'
})

const id = useRoute().params.id
const baseURL = useBaseURL()
const selectedFile = undefined
const errorMessage = ref('')
const formatDate = (date) => {
    return new Date(date).toLocaleDateString('id-ID')
}

const { data: campaign, refresh } = await useFetch(`${baseURL}/api/v1/campaigns/${id}`)
const { data: transactions } = await useFetch(`${baseURL}/api/v1/campaigns/${id}/transactions`)


const formData = ref({
    campaign_id: id,
    file: selectedFile,
    is_primary: 'true',
})

const selectFile = async (event) => {
    const file = event.target.files[0]

    if (file) formData.value.file = file
}

const uploadFile = async () => {
    try {
        const fd = new FormData()
        fd.append('campaign_id', formData.value.campaign_id)
        fd.append('file', formData.value.file)
        fd.append('is_primary', formData.value.is_primary)

        await $fetch('/api/project/upload-image', {
            method: 'POST',
            body: fd,
        })
        await refresh()
        formData.value.file = undefined
    } catch (error) {
        errorMessage.value = error.data?.meta?.message || 'Terjadi kesalahan'
    }
}

</script>
<template>

    <div class="project-page">
        <section class="dashboard-header pt-5">
            <div class="container mx-auto relative">
                <Navbar />
            </div>
        </section>
        <section class="container mx-auto pt-8">
            <div class="flex justify-between items-center">
                <div class="w-full mr-6">
                    <h2 class="text-4xl text-gray-900 mb-2 font-medium">Dashboard</h2>
                </div>
            </div>
            <div class="flex justify-between items-center">
                <div class="w-3/4 mr-6">
                    <h3 class="text-2xl text-gray-900 mb-4">Campaign Details</h3>
                </div>
                <div class="w-1/4 text-right">
                    <nuxt-link :to="`/dashboard/projects/${campaign?.data?.id}/edit`"
                        class="bg-green-button hover:bg-green-button text-white font-bold px-4 py-1 rounded inline-flex items-center">
                        Edit
                    </nuxt-link>
                </div>
            </div>
            <div class="block mb-2">
                <div class="w-full lg:max-w-full lg:flex mb-4">
                    <div
                        class="w-full border border-gray-400 bg-white rounded p-8 flex flex-col justify-between leading-normal">
                        <div>
                            <div class="text-gray-900 font-bold text-xl mb-2">
                                {{ campaign.data.name }}
                            </div>
                            <p class="text-sm font-bold flex items-center mb-1">
                                Short Description
                            </p>
                            <p class="text-gray-700 text-base">
                                {{ campaign.data.short_description }}
                            </p>
                            <p class="text-sm font-bold flex items-center mb-1">
                                Description
                            </p>
                            <p class="text-gray-700 text-base">
                                {{ campaign.data.description }}
                            </p>
                            <p class="text-sm font-bold flex items-center mb-1 mt-4">
                                What Will Funders Get
                            </p>
                            <ul class="list-disc ml-5">
                                <li v-for="perk in campaign.data.perks" :key="perk">{{ perk }}</li>
                            </ul>
                            <p class="text-sm font-bold flex items-center mb-1 mt-4">
                                Price
                            </p>
                            <p class="text-4xl text-gray-700 text-base">Rp. {{
                                campaign.data.goal_amount.toLocaleString('id-ID') }}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex justify-between items-center">
                <div class="w-2/4 mr-6">
                    <h3 class="text-2xl text-gray-900 mb-4 mt-5">Gallery</h3>
                </div>
                <div class="w-2/4 text-right">
                    <input type="file" ref="file" @change="selectFile" class="border p-1 rounded overflow-hidden" accept="image/*">
                    <button @click="uploadFile"
                        class="bg-green-button hover:bg-green-button text-white font-bold px-4 py-2 rounded inline-flex items-center">
                        Upload
                    </button>
                </div>
            </div>
            <div class="grid grid-cols-4 -mx-2">
                <div v-for="(img, index) in campaign?.data?.image" :key="index"
                    class="relative w-full bg-white m-2 p-2 border border-gray-400 rounded">
                    <figure class="item-thumbnail">
                        <img :src="`${baseURL}/${img.image_url}`" class="rounded w-full" />
                    </figure>
                </div>
            </div>
            <div class="flex justify-between items-center">
                <div class="w-3/4 mr-6">
                    <h3 class="text-2xl text-gray-900 mb-4 mt-5">
                        Transaction History
                    </h3>
                </div>
            </div>
            <div class="block mb-2">
                <div class="w-full lg:max-w-full lg:flex mb-4" v-for="transaction in transactions?.data"
                    :key="transaction.id">
                    <div
                        class="w-full border border-gray-400 lg:border-gray-400 bg-white rounded p-8 flex flex-col justify-between leading-normal">
                        <div>
                            <div class="text-gray-900 font-bold text-xl mb-1">
                                {{ transaction.name }}
                            </div>
                            <p class="text-sm text-gray-600 flex items-center mb-2">
                                Rp. {{ transaction.amount.toLocaleString('id-ID') }} &middot; {{
                                    formatDate(transaction.created_at) }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <div class="cta-clip -mt-20"></div>
        <section class="call-to-action bg-purple-progress pt-64 pb-10"></section>
        <Footer />
    </div>
</template>
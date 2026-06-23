<script setup>
const baseURL = useBaseURL()
const id = useRoute().params.id

const { data: campaignData } = await useFetch(`${baseURL}/api/v1/campaigns/${id}`)
const errorMessage = ref('')

const campaigns = reactive({
    name: campaignData.value?.data?.name,
    goal_amount: campaignData.value?.data?.goal_amount,
    short_description: campaignData.value?.data?.short_description,
    description: campaignData.value?.data?.description,
    perks: campaignData.value?.data?.perks?.join(', ')
})

const updateProject = async () => {
    try {
        const { authFetch } = useAuthFetch()
        const response = await authFetch(`/api/v1/campaigns/${id}`, {
            method: 'PUT',
            body: JSON.stringify(campaigns),
            headers: {
                'Content-Type': 'application/json'
            }
        })
        console.log('response:', response)
        navigateTo(`/dashboard/projects/${response.data.id}`)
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
                    <h3 class="text-2xl text-gray-900 mb-4">Edit Campaign {{ campaigns.name }}</h3>
                </div>
                <div class="w-1/4 text-right">
                    <button @click="updateProject"
                        class="bg-green-button hover:bg-green-button text-white font-bold px-4 py-1 rounded inline-flex items-center">
                        Update
                    </button>
                </div>
            </div>
            <div class="block mb-2">
                <div class="w-full lg:max-w-full lg:flex mb-4">
                    <div
                        class="w-full border border-gray-400 bg-white rounded p-8 flex flex-col justify-between leading-normal">
                        <form class="w-full">
                            <div class="flex flex-wrap -mx-3 mb-6">
                                <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                                        Campaign Name
                                    </label>
                                    <input
                                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                        type="text" placeholder="Contoh: Demi Gunpla Demi Istri"
                                        v-model="campaigns.name" />
                                </div>
                                <div class="w-full md:w-1/2 px-3">
                                    <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                                        Price
                                    </label>
                                    <input
                                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                        type="number" placeholder="Contoh: 200000"
                                        v-model.number="campaigns.goal_amount" />
                                </div>
                                <div class="w-full px-3">
                                    <label
                                        class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2 mt-3">
                                        Short Description
                                    </label>
                                    <input
                                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                        type="text" placeholder="Deskripsi singkat mengenai projectmu"
                                        v-model="campaigns.short_description" />
                                </div>
                                <div class="w-full px-3">
                                    <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                                        What will backers get
                                    </label>
                                    <input
                                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                        type="text" placeholder="Contoh: Ayam, Nasi Goreng, Piring"
                                        v-model="campaigns.perks" />
                                </div>
                                <div class="w-full px-3">
                                    <label class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                                        Description
                                    </label>
                                    <textarea
                                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500"
                                        type="text" placeholder="Isi deskripsi panjang untuk projectmu"
                                        v-model="campaigns.description"></textarea>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
        <div class="cta-clip -mt-20"></div>
        <section class="call-to-action bg-purple-progress pt-64 pb-10"></section>
        <Footer />
    </div>
</template>
<script setup>
const route = useRoute()
const id = route.params.id
const baseURL = useBaseURL()
const { authFetch } = useAuthFetch()
const { loggedIn } = useUserSession()
const defaultImage = ref('')

const { data: campaigns } = await useFetch(`${baseURL}/api/v1/campaigns/${id}`)
const transaction = reactive({
    amount: 0,
    campaign_id: parseInt(id)
})

async function fund() {
    try {
        const response = await authFetch(`/api/v1/transactions`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        })
        window.location = response.data.PaymentURL
        console.log(response)
    } catch (error) {
        console.error('Error funding campaign:', error)
    }
}

onMounted(() => {
    defaultImage.value = `${baseURL}/${campaigns.value?.data?.image_url}`
})

const changeImage = (url) => {
    defaultImage.value = url
}

console.log('Campaigns:', campaigns.value)
</script>
<template>

    <div class="project-page">
        <section class="project-header pt-5">
            <div class="container mx-auto relative">
                <Navbar />
            </div>
        </section>
        <section class="container project-container mx-auto -mt-56">
            <div class="flex mt-3">
                <div class="w-3/4 mr-6">
                    <div class="bg-white p-3 mb-3 border border-gray-400 rounded-20">
                        <figure class="item-image">
                            <img :src="defaultImage" alt="" class="rounded-20 w-full" />
                        </figure>
                        <!-- <pre>{{ campaigns.data.image_url }}</pre> -->
                    </div>
                    <div class="flex -mx-2">
                        <div v-for="image in campaigns.data.images" :key="image.image_url"
                            class="relative w-1/4 bg-white m-2 p-2 border border-gray-400 rounded-20">
                            <figure class="item-thumbnail">
                                <img :src="`${baseURL}/${image.image_url}`"
                                    @click="changeImage(`${baseURL}/${image.image_url}`)" alt=""
                                    class="rounded-20 w-full" />
                            </figure>
                        </div>
                    </div>
                </div>
                <div class="w-1/4">
                    <div class="bg-white w-full p-5 border border-gray-400 rounded-20 sticky" style="top: 15px">
                        <h3>Project Leader:</h3>

                        <div class="flex mt-3">
                            <div class="w-1/4">
                                <img :src="`${baseURL}/${campaigns.data.user.image_url}`" alt=""
                                    class="w-full inline-block rounded-full" />
                            </div>
                            <div class="w-3/4 ml-5 mt-1">
                                <div class="font-semibold text-xl text-gray-800">
                                    {{ campaigns.data.user.name }}
                                </div>
                                <div class="font-light text-md text-gray-400">
                                    {{ campaigns.data.backer_count }} backer
                                </div>
                            </div>
                        </div>

                        <h4 class="mt-5 font-semibold">What will you get:</h4>
                        <ul class="list-check mt-3">
                            <li v-for="perk in campaigns.data.perks" :key="perk.id">
                                {{ perk }}
                            </li>
                        </ul>
                        <template v-if="loggedIn">
                            <input type="number"
                                class="border border-gray-500 block w-full px-6 py-3 mt-4 rounded-full text-gray-800 transition duration-300 ease-in-out focus:outline-none focus:shadow-outline"
                                placeholder="Amount in Rp" v-model.number="transaction.amount" @keyup-enter="fund" />
                            <button @click="fund"
                                class="text-center mt-3 button-cta block w-full bg-orange-button hover:bg-green-button text-white font-medium px-6 py-3 text-md rounded-full">
                                Fund Now
                            </button>
                        </template>
                        <template v-else>
                            <nuxt-link to="/login">
                                <p
                                    class="text-center mt-3 button-cta block w-full bg-orange-button hover:bg-green-button text-white font-medium px-6 py-3 text-md rounded-full">
                                    Please log in to fund this project.</p>
                            </nuxt-link>
                        </template>
                    </div>
                </div>
            </div>
        </section>
        <section class="container mx-auto pt-8">
            <div class="flex justify-between items-center">
                <div class="w-full md:w-3/4 mr-6">
                    <h2 class="text-4xl text-gray-900 mb-2 font-medium">
                        {{ campaigns.data.name }}
                    </h2>
                    <p class="font-light text-xl mb-5">
                        {{ campaigns.data.short_description }}
                    </p>

                    <div class="relative progress-bar">
                        <div class="overflow-hidden mb-4 text-xs flex rounded-full bg-gray-200 h-6">
                            <div :style="'width: ' + campaigns.data.current_amount / campaigns.data.goal_amount * 100 + '%'"
                                class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-purple-progress progress-striped">
                            </div>
                        </div>
                    </div>
                    <div class="flex progress-info mb-6">
                        <div class="text-2xl">{{ Math.round(campaigns.data.current_amount / campaigns.data.goal_amount *
                            100) }}%</div>
                        <div class="ml-auto font-semibold text-2xl">Rp {{
                            campaigns.data.current_amount.toLocaleString('id-ID') }}</div>
                    </div>

                    <p class="font-light text-xl mb-5">
                        {{ campaigns.data.description }}
                    </p>
                </div>
                <div class="w-1/4 hidden md:block"></div>
            </div>
        </section>
        <div class="cta-clip -mt-20"></div>
        <CallToAction />
        <Footer />
    </div>
</template>
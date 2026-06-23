<script setup>
definePageMeta({
    middleware: 'auth'
})
const baseURL = useBaseURL()
const { session } = useUserSession()
const { data: campaigns } = await useFetch(`${baseURL}/api/v1/campaigns?user_id=${session.value.user.id}`)
console.log('Session:', session.value.user.id)
console.log('Campaigns:', campaigns.value)
</script>

<template>

    <div class="project-page">
        <section class="dashboard-header pt-5">
            <div class="container mx-auto relative">
                <Navbar />
            </div>
        </section>
        <section class="container mx-auto pt-8">
            <div class="flex justify-between items-center mb-6">
                <div class="w-3/4 mr-6">
                    <h2 class="text-4xl text-gray-900 mb-2 font-medium">Dashboard</h2>
                    <ul class="flex mt-2">
                        <li class="mr-6">
                            <nuxt-link class="text-gray-800 font-bold" to="/dashboard">
                                Your Projects
                            </nuxt-link>
                        </li>
                        <li class="mr-6">
                            <nuxt-link class="text-gray-500 hover:text-gray-800" to="/dashboard/transactions">
                                Your Transactions
                            </nuxt-link>
                        </li>
                    </ul>
                </div>
                <div class="w-1/4 text-right">
                    <nuxt-link to="/dashboard/projects/create"
                        class="bg-orange-button hover:bg-green-button text-white font-bold py-4 px-4 rounded inline-flex items-center">
                        + Create Campaign
                    </nuxt-link>
                </div>
            </div>
            <hr />
            <div class="block mb-2">
                <div class="w-full lg:max-w-full lg:flex mb-4" v-for="campaign in campaigns.data" :key="campaign.id">
                    <div class="h-48 lg:h-auto lg:w-48 flex-none bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden"
                        :style="'background-color: #bbb; background-position: center; background-image: url(' + baseURL + '/' + campaign.image_url + ')'">
                    </div>
                    <nuxt-link :to="`/dashboard/projects/${campaign.id}`"
                        class="border-r border-b border-l border-gray-400 lg:border-l-0 lg:border-t lg:border-gray-400 bg-white rounded-b lg:rounded-b-none lg:rounded-r p-8 flex flex-col justify-between leading-normal w-full">
                        <div class="mb-8">
                            <div class="text-gray-900 font-bold text-xl mb-1">
                                {{ campaign.name }}
                            </div>
                            <p class="text-sm text-gray-600 flex items-center mb-2">
                                Rp. {{ campaign.goal_amount.toLocaleString() }} &middot; {{
                                    Math.round(campaign.current_amount / campaign.goal_amount *
                                100) }}%
                            </p>
                            <p class="text-gray-700 text-base">
                                {{ campaign.short_description }}
                            </p>
                        </div>
                        <div class="flex items-center">
                            <button
                                class="bg-green-button text-white py-2 px-4 rounded" :hover="'bg-green-button-hover'">
                                Detail
                            </button>
                        </div>
                    </nuxt-link>
                </div>
            </div>
        </section>
        <div class="cta-clip -mt-20"></div>
        <section class="call-to-action bg-purple-progress pt-64 pb-10"></section>
        <Footer />
    </div>
</template>
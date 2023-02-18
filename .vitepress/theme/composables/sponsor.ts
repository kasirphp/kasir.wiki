import { ref, onMounted } from 'vue'

interface Sponsors {
    node: Sponsor[]
}

interface Sponsor {
    login: string
    url: string
    avatarUrl: string
    name?: string
    twitterUsername?: string
}

// shared data across instances so we load only once.
const data = ref()

const dataHost = 'https://sponsors.vuejs.org'
const dataUrl = `${dataHost}/vite.json`

export function useSponsor() {
    onMounted(async () => {
        if (data.value) {
            return
        }

        const result = await fetch(dataUrl)
        const json = await result.json()

        data.value = mapSponsors(json)
    })

    return {
        data,
    }
}

function mapSponsors(sponsors: Sponsors) {
    return [
        {
            tier: 'Platinum Sponsor',
            size: 'big',
            items: mapImgPath(sponsors['platinum']),
        },
        {
            tier: 'Gold Sponsors',
            size: 'medium',
            items: mapImgPath(sponsors['gold']),
        },
    ]
}

function mapImgPath(sponsors: Sponsor[]) {
    return sponsors.map((sponsor) => ({
        ...sponsor,
        name: sponsor.name || sponsor.login,
        img: sponsor.avatarUrl,
    }))
}
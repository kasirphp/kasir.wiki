import {ref, onMounted} from "vue";

interface Sponsor {
    name: string;
    img: string;
    url: string;
}

interface Sponsors {
    monthly: Sponsor[];
    oneTime: Sponsor[];
}

const data = ref()
const dataUrl = "https://ghs.vercel.app/sponsors/risangbaskoro"

export function useSponsor() {
    // @ts-ignore
    onMounted(async () => {
        if (data.value) {
            return
        }

        const result = await fetch(dataUrl)
        const json = await result.json()

        console.log(json)

        data.value = mapSponsors(json)
    })

    return {
        data
    }
}

function mapSponsors(sponsors: Sponsors) {
    return [
        {
            tier: 'Monthly Sponsors',
            size: 'big',
            items: mapImgPath(sponsors['platinum'])
        },
        {
            tier: 'One Time Sponsors',
            size: 'medium',
            items: mapImgPath(sponsors['gold'])
        }
    ]
}

function mapImgPath(sponsors: Sponsor[]) {
    return sponsors.map((sponsor) => ({
        ...sponsor,
        img: data.value.avatar_url
    }))
}
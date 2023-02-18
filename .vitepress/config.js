module.exports = {
    title: 'Kasir',
    description: 'Documentation for KasirPHP, a Laravel library for Midtrans payment gateway.',

    vue: {
        reactivityTransform: true,
    },

    themeConfig: {
        logo: '/logo.svg',
        nav: navbar(),
        socialLinks: [
            {icon: 'twitter', link: 'https://twitter.com/i/communities/1623376036779130881'},
            {icon: 'github', link: 'https://github.com/kasirphp'},
        ],
        sidebar: {
            '/': sidebar(),
        },
        footer: {
            copyright: 'Copyright © 2023 Risang Baskoro',
            message: '"Midtrans" and Midtrans Logo are trademark of Midtrans (PT Midtrans). Kasir is not affiliated by Midtrans.',
        }
    }
}

function navbar() {
    return [
        {text: 'Home', link: '/'},
        {text: 'Installation', link: '/installation'},
    ]
}

function sidebar() {
    return [
        {text: 'Installation', link: '/installation'},
        {text: 'Transaction Details', link: '/transaction-details'},
        {text: 'Payment Methods', link: '/payment-methods'},
        {text: 'Core API', link: '/core-api'},
        {text: 'Snap API', link: '/snap'},
    ]
}


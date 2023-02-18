module.exports = {
    title: 'KasirPHP',
    description: 'Documentation for KasirPHP, a Laravel library for Midtrans payment gateway.',

    themeConfig: {
        base: '/docs/',
        nav: [
            {text: 'Home', link: '/'},
        ],
        socialLinks: [
            {icon: 'twitter', link: 'https://twitter.com/i/communities/1623376036779130881'},
            {icon: 'github', link: 'https://github.com/kasirphp'},
        ],
        sidebar: {
            '/': sidebar(),
        },
        footer: {
            copyright: 'Copyright © 2023 Kasir',
            message: '"Midtrans" and Midtrans Logo are trademark of Midtrans (PT Midtrans). Kasir is not affiliated by Midtrans.',
        }
    }
}

function sidebar() {
    return [
        {text: 'Home', link: '/'},
        {text: 'Installation', link: '/installation'},
        {text: 'Transaction Details', link: '/transaction-details'},
        {text: 'Payment Methods', link: '/payment-methods'},
        {text: 'Core API', link: '/coreapi'},
        {text: 'Snap API', link: '/snap'},
    ]
}


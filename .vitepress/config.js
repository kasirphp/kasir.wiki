module.exports = {
    title: 'KasirPHP',
    description: 'Documentation for KasirPHP, a Laravel library for Midtrans payment gateway.',

    themeConfig: {
        base: '/kasirphp/',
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
            message: 'Released under the MIT License.',
            copyright: 'Copyright © 2019-present Evan You'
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


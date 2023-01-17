## Getting Started
Snap is a pre-built interface offered by Midtrans to start accepting payment easily. Snap can be displayed as a pop-up within your app or as a  web page redirect URL hosted by Midtrans.

<img width="210" align="center" alt="Midtrans Snap Pop-up" src="https://user-images.githubusercontent.com/36572342/212890194-36435c27-bd56-4f27-9dea-1e8812ff9ce7.png">


## Snap Redirect
To use Snap Redirect, you can use `Snap` class that comes with Kasir. Create a `Snap` class with the transaction details, and call the `payRedirect()` method. 

```php
Snap::make()
    ->grossAmount(20000)
    ->customerDetails($user)
    ->billingAddress($billing_address)
    ->shippingAddress($shipping_address)
    ->itemDetails($items)
    ->payRedirect();
```

This method will request Midtrans for a redirect URL and automatically redirect your page to Midtrans' hosted Snap page. After the payment is successful, you can redirect the Snap page back to your application back. Read [Configuring Redirect URL After Payment](https://github.com/kasirphp/kasir/wiki/Snap#configuring-redirect-url-after-payment) 

## Configuring Redirect URL After Payment
Please refer to this Midtrans documentation: https://docs.midtrans.com/en/snap/advanced-feature?id=configuring-redirect-url
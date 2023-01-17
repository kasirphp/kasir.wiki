## Getting Started
Transaction details allow the merchant to reference the transaction on the [Merchant Account Portal (MAP) page](https://dashboard.midtrans.com/transactions). These parameters include the customer's information, billing address, shipping address, item details, etc. You can add these parameters to the `Kasir` object using predefined methods.


## Gross Amount

The gross amount is how much your user will be charged. It is required if there are no items with prices and quantities passed in the transaction.

To define a gross amount, you can do it when you initialise `Kasir`:

```php
Kasir::make(12000);
```

or you can do it after initialising `Kasir` using `grossAmount()` method:

```php
Kasir::make()
    ->grossAmount(12000);
```

This parameter requires an integer that represents payment in Indonesian Rupiah (IDR).

> Parameter must be larger than 0.


## Order ID

Order ID can be used to differentiate orders and payments in your app. It should be a unique string. By default, Kasir generates a `Str::orderedUuid()` to assign as the Order ID. However, you can override the Order ID with any string you want by using the `orderId()` method.

```php
$order_id = 'order-'.Str::random(10)

Kasir::make(12000)
    ->orderId($order_id);
```

You can also pass a `Closure` as a parameter. This anonymous function will be executed when it is used as the parameter.

```php
Kasir::make(12000)
    ->orderId(function () {
        return 'order-'.Str::random(10);
    });
```

> If `order_id` is not unique, it will return an `MidtransApiException`.



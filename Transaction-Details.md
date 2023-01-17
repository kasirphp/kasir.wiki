## Getting Started
Transaction details allows the merchant to refer the transaction in the [Merchant Account Portal (MAP) page](https://dashboard.midtrans.com/transactions). These parameters includes Customer's Information, Billing Address, Shipping Address, Item Details, etc. You can add this parameters to the `Kasir` object using pre-defined methods.


## Gross Amount

Gross amount is how much your user will be charged. Gross amount is **required** if there are no items that have price and quantities passed in the transaction.

To define a gross amount, you can do it when you initialise `Kasir`:

```php
Kasir::make(12000);
```

or you can do it after initialising `Kasir` using `grossAmount()` method:

```php
Kasir::make()
    ->grossAmount(12000);
```

This parameter requires an integer that represents payment in Indonesian Rupiah (IDR). It also **must to be larger than 0**.


## Order ID

Order ID can be used to differentiate order and payments in your app. Order ID should be a unique string. By default, Kasir generates a `Str::orderedUuid()` to assign as your Order ID. However, you can override the Order ID by any string you want by using `orderId()` method.

```php
$order_id = 'order-'.Str::random(10)

Kasir::make(12000)
    ->orderId($order_id);
```

You can also pass a `Closure` as a parameter. This anonymous function will be executed when used as the parameter.

```php
Kasir::make(12000)
    ->orderId(function () {
        return 'order-'.Str::random(10);
    });
```


> If `order_id` is not unique, it will return an `MidtransApiException`.
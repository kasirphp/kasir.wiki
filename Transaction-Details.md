<!-- TOC -->
  * [Getting Started](#getting-started)
  * [Gross Amount](#gross-amount)
  * [Order ID](#order-id)
  * [Gross Amount and Order ID in One Method](#gross-amount-and-order-id-in-one-method)
  * [Item Details](#item-details)
  * [Customer Details](#customer-details)
  * [Billing Address and Shipping Address](#billing-address-and-shipping-address)
<!-- TOC -->

## Getting Started

Transaction details allow the merchant to reference the transaction on
the [Merchant Account Portal (MAP) page](https://dashboard.midtrans.com/transactions). These parameters include the
customer's information, billing address, shipping address, item details, etc. You can add these parameters to
the `Kasir` object using predefined methods.

## Gross Amount

The gross amount is how much your user will be charged. It is required if there are no items with prices and quantities
passed in the transaction.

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

If payment process is initiated without `gross_amount` defined at initialisation or using `grossAmount()` method, your
application will throw the `ZeroGrossAmountException`.

> Parameter must be greater than 0.

## Order ID

Order ID can be used to differentiate orders and payments in your app. It should be a unique string. By default, Kasir
generates a `Str::orderedUuid()` to assign as the Order ID. However, you can override the Order ID with any string you
want by using the `orderId()` method.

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

## Gross Amount and Order ID in One Method

`Kasir` also comes with a `transactionDetails()` method that accepts an `array` or `Closure` as its parameter. This
method takes an array with `gross_amount` and `order_id` as its keys.

```php
$transaction_details = [
    'gross_amount' => 10000,
    'order_id' => 'order-'.Str::random(10),
];
```

Then pass it as the parameter:

```php
Kasir::make()
    ->transactionDetails($transaction_details);
```

or pass a `Closure` as the parameter:

```php
Kasir::make()
    ->transactionDetails(fn () => [
        'gross_amount' => 10000,
        'order_id' => 'order-'.Str::random(10),
    ]);
```

> `gross_amount` should be an **integer greater than 0**, and `order_id` should be **an unique string**.

> Please refer
> to [Midtrans' Documentation about 'transaction_details' object](https://docs.midtrans.com/en/technical-reference/payment-link-api?id=transaction_details-object)

## Item Details

You can add 'items_details' as the transaction information. This items will appear in your transactions in Merchant
Account Portal.

You can use `itemDetails()` method to add item details to your `Kasir` object. This method accepts an `array` or
a `Closure` that returns an array as its parameter. The required key for the array parameters are:

- 'name': `string`
- 'price': `int`
- 'quantity': `int`

> Please refer
> to [Midtrans' Documentation about 'item_details' object](https://docs.midtrans.com/en/technical-reference/payment-link-api?id=item_details-object)

Call `itemDetails()` method to add your 'item_details':

```php
$items = [
    [
        'name' => 'Logitech MX Master 3',
        'price' => 1433000
        'quantity' => 1,
    ], [
        'name' => 'Keychron K3 v2',
        'price' => 1500000
        'quantity' => 1,
    ],
];

Kasir::make()
    ->itemDetails($items);
```

or use a `Closure` with the request from your Controller:

```php
Kasir::make()
    ->itemDetails(fn () => $request['items']);
```

> Note: `gross_amount` will be automatically calculated when you specify items with `quantity` and `price`.
> If `quantity` or `price` key is not specified and the `gross_amount` is null, it will throw an `Exception`. Refer
> to [Gross Amount section](#gross-amount).

## Customer Details

You can add 'customer_details' as the transaction information. This items will appear in your transactions in Merchant
Account Portal.

You can use `customerDetails()` method to add customer details to your `Kasir` object. This method accepts an `array` or
a `Closure` that returns an array as its parameter. The required key for the array parameters are:

- 'first_name': `string`
- 'email': `string`
- 'phone': `int`

But, you can add optional parameters as follows:

- 'last_name': `string`
- 'notes': `string`

> Please refer
> to [Midtrans' Documentation about 'customer_details' object](https://docs.midtrans.com/en/technical-reference/payment-link-api?id=customer_details-object)

Call `customerDetails()` method to add your `customer_details`:

```php
$user = User::where('first_name', 'Risang')->get()->first();

Kasir::make()
    ->itemDetails($items)
    ->customerDetails($user->toArray());
```

## Billing Address and Shipping Address

...

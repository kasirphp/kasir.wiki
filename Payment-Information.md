## Getting Started
Transaction details allows the merchant to refer the transaction in the (Merchant Account Portal (MAP) page)(https://dashboard.midtrans.com/transactions). These parameters includes Customer's Information, Billing Address, Shipping Address, Item Details, etc. You can add this parameters to the `Kasir` object using pre-defined methods.

## Gross Amount
Gross amount is how much your user will be charged. Gross amount is **required** if there is no items that have price and quantities passed in the transaction.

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
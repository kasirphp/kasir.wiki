<!-- TOC -->
  * [Getting Started](#getting-started)
  * [Payment Methods](#payment-methods)
    * [Card](#card)
    * [Bank Transfer](#bank-transfer)
      * [Permata Virtual Account](#permata-virtual-account)
      * [BCA Virtual Account](#bca-virtual-account)
      * [BNI Virtual Account](#bni-virtual-account)
      * [BRI Virtual Account](#bri-virtual-account)
      * [Mandiri Bill](#mandiri-bill)
    * [Direct Debit](#direct-debit)
      * [BCA Klikpay](#bca-klikpay)
      * [KlikBCA](#klikbca)
      * [Danamon Online](#danamon-online)
      * [BRImo](#brimo)
      * [CIMB Clicks](#cimb-clicks)
      * [UOB EZpay](#uob-ezpay)
    * [E-Money](#e-money)
    * [Over the Counter](#over-the-counter)
    * [Cardless Credit](#cardless-credit)
<!-- TOC -->

## Getting Started

Payment API is intended for performing transactions and deduct funds from the customer, depending on the payment method
selected. You can tokenize, approve, deny, refund, or cancel a transactions.

Every method in this page will return a `MidtransResponse` instance, which inherits from Laravel `Response` class with
additional features and methods.

## Payment Methods

### Card

Using Card payment method, customers can make payments using a credit card or any online-transaction-capable debit card
within Visa, MasterCard, JCB, or Amex network. Midtrans sends real-time notification when the customer completes the
payment.

You can use `->creditCard()` method to perform a card payment. This method receives a `CreditCard` instance as its
parameter. You can use `CreditCard::make()` method to create a new instance.

The `CreditCard` class has 4 required parameters; `card_number`, `card_exp_month`, `card_exp_year`, and `card_cvv`.

Under the hood, when you charge this payment method, Kasir will tokenize the card using Midtrans API and can be used to
perform a charge using the tokenized card.

```php
// use Kasir\Kasir\Kasir;
// use Kasir\Kasir\Payment\CreditCard\CreditCard;

$card_number = '4811 1111 1111 1114';
$card_exp_month = '01';
$card_exp_year = '2025';
$card_cvv = '123';

$kasir = Kasir::make(10000)
    ->creditCard(CreditCard::make($card_number, $card_exp_month, $card_exp_year, $card_cvv));
```

### Bank Transfer

Bank Transfer is one of the payment methods offered by Midtrans. By using this method, your customers can make a payment
via bank transfer and Midtrans will send real time notification when the payment is completed.

A list of bank transfer payment methods supported by Midtrans is given below.

- Permata Virtual Account
- BCA Virtual Account
- BNI Virtual Account
- BRI Virtual Account
- Mandiri Bill

#### Permata Virtual Account

Use `->permataVA()` method to perform a Permata Virtual Account payment. This method receives these parameters:

- `$va_number` - Custom VA number assigned by you.
- `$recipient_name` - Recipient name shown on the payment details.

```php
$kasir = Kasir::make(10000)
    ->permataVA('1234567890', 'John Doe');
```

#### BCA Virtual Account

Use `->bcaVA()` method to perform a BCA Virtual Account payment. This method receives these parameters:

- `$va_number` - Custom VA number assigned by you.
- `$sub_company_code` - BCA sub company code directed for this transactions.
- `$inquiry_text_en` - English Inquiry Text.
- `$inquiry_text_id` - Indonesian Inquiry Text.
- `$payment_text_en` - English Payment Text.
- `$payment_text_id` - Indonesian Payment Text.

```php
$kasir = Kasir::make(10000)
    ->bcaVA('1234567890', '12345', 'Inquiry Text', 'Inquiry Text', 'Payment Text', 'Payment Text');
```

#### BNI Virtual Account

Use `->bniVA()` method to perform a Mandiri Bill Payment. This method receives a `$va_number` parameter.

```php
$kasir = Kasir::make(10000)
    ->bniVA('1234567890');
```

#### BRI Virtual Account

Use `->briVA()` method to perform a Mandiri Bill Payment. This method receives a `$va_number` parameter.

```php
$kasir = Kasir::make(10000)
    ->briVA('1234567890');
```

#### Mandiri Bill

Use `->mandiriBill()` method to perform a Mandiri Bill Payment. This method receives these parameters:

- `$bill_info1` - Label 1. `Required`
- `$bill_info2` - Value for Label 1. `Required`
- `$bill_info3` - Label 2.
- `$bill_info4` - Value for Label 2.
- `$bill_info5` - Label 3.
- `$bill_info6` - Value for Label 3.
- `$bill_info7` - Label 4.
- `$bill_info8` - Value for Label 4.
- `$bill_key` - Custom bill key assigned by you.

```php
$kasir = Kasir::make(10000)
    ->mandiriBill('Payment for', 'Order #123');
```

### Direct Debit

#### BCA Klikpay

Use `->bcaKlikpay()` method to perform a BCA Klikpay payment. This method receives these parameters:

- `$description` - Description of the payment. `Required`
- `$misc_fee` - Additional fee for documentation.

```php
$kasir = Kasir::make(10000)
    ->bcaKlikpay('Payment for Order #123');
```

#### KlikBCA

Use `->klikBca()` method to perform a KlikBCA payment. This method receives these parameters:

- `$description` - Description of the payment. `Required`
- `$user_id` - KlikBCA User ID. `Required`

```php
$kasir = Kasir::make(10000)
    ->klikBca('Payment for Order #123', '1');
```

#### Danamon Online

Use `->danamonOnline()` method to perform a Danamon Online payment.

```php
$kasir = Kasir::make(10000)
    ->danamonOnline();
```

#### BRImo

Use `->briMo()` method to perform a BRImo payment.

```php
$kasir = Kasir::make(10000)
    ->briMo();
```

#### CIMB Clicks

Use `->cimbClicks()` method to perform a CIMB Clicks payment. This method receives this parameter:

- `$description` - Description of the payment. `Required`

```php
$kasir = Kasir::make(10000)
    ->cimbClicks('Payment for Order #123');
```

#### UOB EZpay

Use `->uobEzpay()` method to perform a UOB EZpay payment.

```php
$kasir = Kasir::make(10000)
    ->uobEzpay();
```

### E-Money

### Over the Counter

### Cardless Credit



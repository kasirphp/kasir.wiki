<!-- TOC -->
  * [Getting Started](#getting-started)
  * [Payment Methods](#payment-methods)
    * [Card](#card)
    * [Bank Transfer](#bank-transfer)
    * [Direct Debit](#direct-debit)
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

Create a Credit Card object and pass it to 

[//]: # (TODO: Create Card Payment Page)

### Bank Transfer

Bank Transfer is one of the payment methods offered by Midtrans. By using this method, your customers can make a payment via bank transfer and Midtrans will send real time notification when the payment is completed.

A list of bank transfer payment methods supported by Midtrans is given below.

- Permata Virtual Account
- BCA Virtual Account
- Mandiri Bill Payment
- BNI Virtual Account
- BRI Virtual Account

### Direct Debit

### E-Money

### Over the Counter

### Cardless Credit



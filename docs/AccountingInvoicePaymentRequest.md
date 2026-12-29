# AccountingInvoicePaymentRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**currency** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**paymentDate** | **string** |  | [optional] [default to undefined]
**voidedDate** | **string** |  | [optional] [default to undefined]
**source** | [**Source3f0Enum**](Source3f0Enum.md) |  | [optional] [default to undefined]
**externalId** | **string** | Stable upstream identifier for this payment (e.g. Stripe balance transaction \&#39;btxn_...\&#39;, Stripe credit note \&#39;cn_...\&#39;, or the mart\&#39;s event external_id for customer-balance applications). Used as the natural dedup/idempotency key. Null for manually-entered payments. | [default to undefined]
**paymentMethod** | [**AccountingInvoicePaymentPaymentMethodEnum**](AccountingInvoicePaymentPaymentMethodEnum.md) |  | [optional] [default to undefined]
**cardBrand** | **string** |  | [optional] [default to undefined]
**cardLast4** | **string** |  | [optional] [default to undefined]
**writeoffAmount** | **number** |  | [optional] [default to undefined]
**invoice** | **number** |  | [default to undefined]
**paymentJournalEntry** | **number** |  | [optional] [default to undefined]
**paymentTransaction** | **number** |  | [optional] [default to undefined]
**fxGainLossRealizedTransaction** | **number** |  | [optional] [default to undefined]
**paymentTermDiscountTransaction** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]
**paymentTransactions** | **Array&lt;number&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingInvoicePaymentRequest } from 'campfire-typescript-sdk';

const instance: AccountingInvoicePaymentRequest = {
    currency,
    amount,
    paymentDate,
    voidedDate,
    source,
    externalId,
    paymentMethod,
    cardBrand,
    cardLast4,
    writeoffAmount,
    invoice,
    paymentJournalEntry,
    paymentTransaction,
    fxGainLossRealizedTransaction,
    paymentTermDiscountTransaction,
    voidedJournalEntry,
    paymentTransactions,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

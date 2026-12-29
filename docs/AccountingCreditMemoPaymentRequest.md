# AccountingCreditMemoPaymentRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**currency** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**paymentDate** | **string** |  | [optional] [default to undefined]
**voidedDate** | **string** |  | [optional] [default to undefined]
**creditMemo** | **number** |  | [default to undefined]
**paymentJournalEntry** | **number** |  | [default to undefined]
**paymentTransaction** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingCreditMemoPaymentRequest } from 'campfire-typescript-sdk';

const instance: AccountingCreditMemoPaymentRequest = {
    currency,
    amount,
    paymentDate,
    voidedDate,
    creditMemo,
    paymentJournalEntry,
    paymentTransaction,
    voidedJournalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

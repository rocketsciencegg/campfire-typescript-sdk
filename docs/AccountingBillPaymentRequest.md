# AccountingBillPaymentRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**currency** | **string** |  | [optional] [default to undefined]
**amount** | **number** |  | [optional] [default to undefined]
**paymentDate** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**sourceReportedDate** | **string** |  | [optional] [default to undefined]
**voidedDate** | **string** |  | [optional] [default to undefined]
**bill** | **number** |  | [default to undefined]
**paymentJournalEntry** | **number** |  | [default to undefined]
**paymentTransaction** | **number** |  | [optional] [default to undefined]
**checkPayment** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AccountingBillPaymentRequest } from 'campfire-typescript-sdk';

const instance: AccountingBillPaymentRequest = {
    currency,
    amount,
    paymentDate,
    source,
    sourceId,
    sourceReportedDate,
    voidedDate,
    bill,
    paymentJournalEntry,
    paymentTransaction,
    checkPayment,
    voidedJournalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

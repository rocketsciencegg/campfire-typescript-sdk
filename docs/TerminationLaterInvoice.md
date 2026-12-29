# TerminationLaterInvoice


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**invoiceId** | **number** |  | [default to undefined]
**invoiceNumber** | **string** |  | [default to undefined]
**invoiceDate** | **string** |  | [default to undefined]
**totalAmount** | **number** |  | [default to undefined]
**amountPaid** | **number** |  | [default to undefined]
**cancelledAmount** | **number** |  | [default to undefined]
**memoAmount** | **string** |  | [default to undefined]
**appliedAmount** | **string** |  | [default to undefined]
**successorCreditAmount** | **string** |  | [default to undefined]
**blockingReason** | **string** |  | [default to undefined]
**action** | [**ActionEnum**](ActionEnum.md) |  | [default to undefined]
**reason** | **string** |  | [default to undefined]
**voidDate** | **string** |  | [default to undefined]

## Example

```typescript
import { TerminationLaterInvoice } from 'campfire-typescript-sdk';

const instance: TerminationLaterInvoice = {
    invoiceId,
    invoiceNumber,
    invoiceDate,
    totalAmount,
    amountPaid,
    cancelledAmount,
    memoAmount,
    appliedAmount,
    successorCreditAmount,
    blockingReason,
    action,
    reason,
    voidDate,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

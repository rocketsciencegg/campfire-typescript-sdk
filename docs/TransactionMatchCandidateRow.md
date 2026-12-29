# TransactionMatchCandidateRow

A bill or invoice that could match the bank transaction.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rowKind** | **string** |  | [default to undefined]
**transactionId** | **number** |  | [default to undefined]
**sourceType** | **string** |  | [default to undefined]
**sourceId** | **number** |  | [default to undefined]
**similarity** | **number** |  | [default to undefined]
**amount** | **string** |  | [default to undefined]
**currency** | **string** |  | [default to undefined]
**counterparty** | **string** |  | [default to undefined]
**itemDate** | **string** |  | [default to undefined]
**dueDate** | **string** |  | [default to undefined]
**referenceNumber** | **string** |  | [default to undefined]
**amountWithinTolerance** | **boolean** |  | [default to undefined]
**alreadySuggested** | **boolean** |  | [default to undefined]
**skippedReason** | **string** |  | [default to undefined]
**matchStatus** | **string** |  | [default to undefined]
**partnerTransactionId** | **number** |  | [default to undefined]
**debitTransactionId** | **number** |  | [default to undefined]
**creditTransactionId** | **number** |  | [default to undefined]
**accountId** | **number** |  | [default to undefined]
**accountName** | **string** |  | [default to undefined]
**departmentId** | **number** |  | [default to undefined]
**vendorId** | **number** |  | [default to undefined]

## Example

```typescript
import { TransactionMatchCandidateRow } from 'campfire-typescript-sdk';

const instance: TransactionMatchCandidateRow = {
    rowKind,
    transactionId,
    sourceType,
    sourceId,
    similarity,
    amount,
    currency,
    counterparty,
    itemDate,
    dueDate,
    referenceNumber,
    amountWithinTolerance,
    alreadySuggested,
    skippedReason,
    matchStatus,
    partnerTransactionId,
    debitTransactionId,
    creditTransactionId,
    accountId,
    accountName,
    departmentId,
    vendorId,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

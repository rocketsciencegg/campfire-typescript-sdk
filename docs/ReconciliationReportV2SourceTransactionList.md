# ReconciliationReportV2SourceTransactionList


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**currency** | **string** | Return currency that corresponds to the amounts in currency. | [readonly] [default to undefined]
**postedAt** | **string** |  | [optional] [default to undefined]
**debitAmountInCurrency** | **number** | Return debit amount in the reconciliation report\&#39;s currency context. | [readonly] [default to undefined]
**creditAmountInCurrency** | **number** | Return credit amount in the reconciliation report\&#39;s currency context. | [readonly] [default to undefined]
**bankDescription** | **string** |  | [optional] [default to undefined]
**reconciliationTransaction** | [**Array&lt;ReconciliationReportV2SourceReconciliationTransaction&gt;**](ReconciliationReportV2SourceReconciliationTransaction.md) |  | [readonly] [default to undefined]
**isCleared** | **boolean** |  | [readonly] [default to undefined]
**isMatched** | **boolean** |  | [readonly] [default to undefined]
**journalId** | **number** |  | [readonly] [default to undefined]
**journalOrder** | **string** |  | [readonly] [default to undefined]

## Example

```typescript
import { ReconciliationReportV2SourceTransactionList } from 'campfire-typescript-sdk';

const instance: ReconciliationReportV2SourceTransactionList = {
    id,
    currency,
    postedAt,
    debitAmountInCurrency,
    creditAmountInCurrency,
    bankDescription,
    reconciliationTransaction,
    isCleared,
    isMatched,
    journalId,
    journalOrder,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

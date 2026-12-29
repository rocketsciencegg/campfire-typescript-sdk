# PatchedIntercompanyJournalEntryRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**reversalDate** | **string** |  | [optional] [default to undefined]
**order** | **string** |  | [optional] [default to undefined]
**journalsToDelete** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**exchangeRates** | **any** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]
**csvUploadRunId** | **number** | Upload run to record this row against; must be one of your own runs. Ignored on update. | [optional] [default to undefined]
**csvUploadRowNumber** | **number** | Spreadsheet row this document starts on (the header is row 1), recorded with it. Ignored on update. | [optional] [default to undefined]
**closeTaskId** | **string** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**bankTransactionId** | **number** |  | [optional] [default to undefined]
**statementTransactionId** | **number** |  | [optional] [default to undefined]
**type** | [**TypeB9aEnum**](TypeB9aEnum.md) |  | [optional] [default to undefined]
**journalId** | **string** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**createdAutomatically** | **boolean** |  | [optional] [default to undefined]
**date** | **string** |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**reversalOf** | **number** |  | [optional] [default to undefined]
**entities** | **Array&lt;number&gt;** | Entities involved in this intercompany journal entry. Used for consolidation filtering. | [optional] [default to undefined]

## Example

```typescript
import { PatchedIntercompanyJournalEntryRequest } from 'campfire-typescript-sdk';

const instance: PatchedIntercompanyJournalEntryRequest = {
    reversalDate,
    order,
    journalsToDelete,
    exchangeRates,
    source,
    sourceId,
    sourceFile,
    csvUploadRunId,
    csvUploadRowNumber,
    closeTaskId,
    chatUuid,
    bankTransactionId,
    statementTransactionId,
    type,
    journalId,
    memo,
    currency,
    createdAutomatically,
    date,
    refNumber,
    reversalOf,
    entities,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

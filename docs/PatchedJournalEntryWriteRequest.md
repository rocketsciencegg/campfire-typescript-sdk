# PatchedJournalEntryWriteRequest

Documentation-only request schema for creating/updating a journal entry.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactions** | [**Array&lt;JournalEntryLineWriteRequest&gt;**](JournalEntryLineWriteRequest.md) |  | [optional] [default to undefined]
**reversalDate** | **string** |  | [optional] [default to undefined]
**order** | **string** |  | [optional] [default to undefined]
**revenueTransactions** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**bulkUpload** | **boolean** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**closeTaskId** | **string** |  | [optional] [default to undefined]
**updateReversal** | **boolean** |  | [optional] [default to false]
**journalsToDelete** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**csvUploadRunId** | **number** | Upload run to record this row against; must be one of your own runs. Ignored on update. | [optional] [default to undefined]
**csvUploadRowNumber** | **number** | Spreadsheet row this document starts on (the header is row 1), recorded with it. Ignored on update. | [optional] [default to undefined]
**type** | [**TypeB9aEnum**](TypeB9aEnum.md) |  | [optional] [default to undefined]
**journalId** | **string** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**useAverageRate** | **boolean** |  | [optional] [default to undefined]
**createdAutomatically** | **boolean** |  | [optional] [default to undefined]
**date** | **string** |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**recurrentJournalEntry** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**reversalOf** | **number** |  | [optional] [default to undefined]
**intercompanyJournal** | **number** |  | [optional] [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]
**chat** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedJournalEntryWriteRequest } from 'campfire-typescript-sdk';

const instance: PatchedJournalEntryWriteRequest = {
    transactions,
    reversalDate,
    order,
    revenueTransactions,
    bulkUpload,
    chatUuid,
    closeTaskId,
    updateReversal,
    journalsToDelete,
    csvUploadRunId,
    csvUploadRowNumber,
    type,
    journalId,
    memo,
    currency,
    exchangeRate,
    exchangeRateBook,
    useAverageRate,
    createdAutomatically,
    date,
    refNumber,
    source,
    sourceId,
    recurrentJournalEntry,
    entity,
    reversalOf,
    intercompanyJournal,
    sourceFile,
    chat,
    contract,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

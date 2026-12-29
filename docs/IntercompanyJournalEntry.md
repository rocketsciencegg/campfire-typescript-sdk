# IntercompanyJournalEntry


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**transactions** | [**Array&lt;ChartTransaction&gt;**](ChartTransaction.md) |  | [optional] [readonly] [default to undefined]
**attachments** | **Array&lt;any&gt;** |  | [readonly] [default to undefined]
**reversalOfOrder** | **string** |  | [optional] [readonly] [default to undefined]
**reversals** | **Array&lt;{ [key: string]: any; }&gt;** |  | [readonly] [default to undefined]
**order** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]
**closeTaskId** | **string** |  | [optional] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [optional] [readonly] [default to undefined]
**type** | [**TypeB9aEnum**](TypeB9aEnum.md) |  | [optional] [default to undefined]
**journalId** | **string** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**createdAutomatically** | **boolean** |  | [optional] [default to undefined]
**date** | **string** |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**reversalOf** | **number** |  | [optional] [default to undefined]
**entities** | **Array&lt;number&gt;** | Entities involved in this intercompany journal entry. Used for consolidation filtering. | [optional] [default to undefined]

## Example

```typescript
import { IntercompanyJournalEntry } from 'campfire-typescript-sdk';

const instance: IntercompanyJournalEntry = {
    id,
    transactions,
    attachments,
    reversalOfOrder,
    reversals,
    order,
    source,
    sourceFile,
    closeTaskId,
    isDeleted,
    deletedAt,
    type,
    journalId,
    memo,
    currency,
    createdAutomatically,
    date,
    refNumber,
    createdAt,
    lastModifiedAt,
    reversalOf,
    entities,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

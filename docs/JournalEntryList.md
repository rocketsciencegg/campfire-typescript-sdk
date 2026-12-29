# JournalEntryList

Lightweight serializer for journal entry lists

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**order** | **string** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**date** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**entityName** | **string** |  | [optional] [readonly] [default to undefined]
**entityCurrency** | **string** |  | [optional] [readonly] [default to undefined]
**createdBy** | **number** | Derived user ID of the journal entry creator. Check created_by_source before explaining provenance. | [readonly] [default to undefined]
**createdByName** | **string** | Derived name of the journal entry creator. Check created_by_source before explaining provenance. | [readonly] [default to undefined]
**createdBySource** | **string** | Provenance for created_by and created_by_name: \&#39;draft_queue_created_by\&#39;, \&#39;chart_transaction_last_modified_by_fallback\&#39;, or null. | [readonly] [default to undefined]
**transactionCount** | **number** |  | [readonly] [default to undefined]
**totalAmount** | **number** | Total debit amount of the entry (equals total credit for a balanced entry). | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [readonly] [default to undefined]
**type** | [**TypeB9aEnum**](TypeB9aEnum.md) |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { JournalEntryList } from 'campfire-typescript-sdk';

const instance: JournalEntryList = {
    id,
    order,
    memo,
    date,
    currency,
    entityName,
    entityCurrency,
    createdBy,
    createdByName,
    createdBySource,
    transactionCount,
    totalAmount,
    lastModifiedAt,
    type,
    source,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

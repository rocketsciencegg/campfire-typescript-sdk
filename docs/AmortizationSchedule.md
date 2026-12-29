# AmortizationSchedule


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [optional] [default to undefined]
**journalEntryOrder** | **string** |  | [optional] [readonly] [default to undefined]
**isMigrated** | **boolean** |  | [readonly] [default to undefined]
**date** | **string** |  | [default to undefined]
**amount** | **number** |  | [default to undefined]
**posted** | **boolean** |  | [optional] [default to undefined]
**transaction** | **number** |  | [optional] [default to undefined]
**billLine** | **number** |  | [optional] [default to undefined]
**debitMemoLine** | **number** |  | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { AmortizationSchedule } from 'campfire-typescript-sdk';

const instance: AmortizationSchedule = {
    id,
    journalEntryOrder,
    isMigrated,
    date,
    amount,
    posted,
    transaction,
    billLine,
    debitMemoLine,
    journalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

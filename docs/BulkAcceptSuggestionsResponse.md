# BulkAcceptSuggestionsResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**selected** | **number** |  | [default to undefined]
**applied** | **number** |  | [default to undefined]
**drafted** | **number** |  | [default to undefined]
**blocked** | **number** |  | [default to undefined]
**truncated** | **boolean** |  | [default to undefined]
**blockedItems** | [**Array&lt;BulkAcceptBlockedItem&gt;**](BulkAcceptBlockedItem.md) |  | [default to undefined]
**appliedItems** | [**Array&lt;BulkAcceptAppliedItem&gt;**](BulkAcceptAppliedItem.md) |  | [default to undefined]

## Example

```typescript
import { BulkAcceptSuggestionsResponse } from 'campfire-typescript-sdk';

const instance: BulkAcceptSuggestionsResponse = {
    selected,
    applied,
    drafted,
    blocked,
    truncated,
    blockedItems,
    appliedItems,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

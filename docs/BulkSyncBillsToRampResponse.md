# BulkSyncBillsToRampResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **string** |  | [default to undefined]
**successfulBills** | [**Array&lt;BulkSyncBillsToRampSyncedBill&gt;**](BulkSyncBillsToRampSyncedBill.md) | Absent when no bill was eligible to sync. | [optional] [default to undefined]

## Example

```typescript
import { BulkSyncBillsToRampResponse } from 'campfire-typescript-sdk';

const instance: BulkSyncBillsToRampResponse = {
    message,
    successfulBills,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

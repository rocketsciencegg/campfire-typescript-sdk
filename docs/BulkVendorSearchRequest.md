# BulkVendorSearchRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**vendors** | [**Array&lt;BulkVendorRequest&gt;**](BulkVendorRequest.md) |  | [default to undefined]
**upsert** | **boolean** | If true, create vendors that don\&#39;t exist | [optional] [default to false]

## Example

```typescript
import { BulkVendorSearchRequest } from 'campfire-typescript-sdk';

const instance: BulkVendorSearchRequest = {
    vendors,
    upsert,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

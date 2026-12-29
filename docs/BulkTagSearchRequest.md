# BulkTagSearchRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tags** | [**Array&lt;BulkTagRequest&gt;**](BulkTagRequest.md) |  | [default to undefined]
**upsert** | **boolean** | If true, create tags that don\&#39;t exist | [optional] [default to false]

## Example

```typescript
import { BulkTagSearchRequest } from 'campfire-typescript-sdk';

const instance: BulkTagSearchRequest = {
    tags,
    upsert,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

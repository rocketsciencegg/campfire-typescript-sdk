# BulkDepartmentSearchRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**departments** | [**Array&lt;BulkDepartmentRequest&gt;**](BulkDepartmentRequest.md) |  | [default to undefined]
**upsert** | **boolean** | If true, create departments that don\&#39;t exist | [optional] [default to false]

## Example

```typescript
import { BulkDepartmentSearchRequest } from 'campfire-typescript-sdk';

const instance: BulkDepartmentSearchRequest = {
    departments,
    upsert,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

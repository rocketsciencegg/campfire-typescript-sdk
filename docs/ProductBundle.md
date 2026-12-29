# ProductBundle


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**bundleName** | **string** |  | [default to undefined]
**bundleDescription** | **string** |  | [optional] [default to undefined]
**stripeProductId** | **string** |  | [optional] [default to undefined]
**anrokItemId** | **string** |  | [readonly] [default to undefined]
**combineInvoiceLines** | **boolean** |  | [optional] [default to undefined]
**lines** | [**Array&lt;ProductBundleLine&gt;**](ProductBundleLine.md) |  | [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [optional] [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [readonly] [default to undefined]

## Example

```typescript
import { ProductBundle } from 'campfire-typescript-sdk';

const instance: ProductBundle = {
    id,
    bundleName,
    bundleDescription,
    stripeProductId,
    anrokItemId,
    combineInvoiceLines,
    lines,
    createdAt,
    lastModifiedAt,
    isDeleted,
    deletedAt,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

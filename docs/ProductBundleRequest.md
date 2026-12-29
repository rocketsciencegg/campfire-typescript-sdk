# ProductBundleRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bundleName** | **string** |  | [default to undefined]
**bundleDescription** | **string** |  | [optional] [default to undefined]
**stripeProductId** | **string** |  | [optional] [default to undefined]
**combineInvoiceLines** | **boolean** |  | [optional] [default to undefined]
**lines** | [**Array&lt;ProductBundleLineRequest&gt;**](ProductBundleLineRequest.md) |  | [default to undefined]

## Example

```typescript
import { ProductBundleRequest } from 'campfire-typescript-sdk';

const instance: ProductBundleRequest = {
    bundleName,
    bundleDescription,
    stripeProductId,
    combineInvoiceLines,
    lines,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

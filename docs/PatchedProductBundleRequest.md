# PatchedProductBundleRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bundleName** | **string** |  | [optional] [default to undefined]
**bundleDescription** | **string** |  | [optional] [default to undefined]
**stripeProductId** | **string** |  | [optional] [default to undefined]
**combineInvoiceLines** | **boolean** |  | [optional] [default to undefined]
**lines** | [**Array&lt;ProductBundleLineRequest&gt;**](ProductBundleLineRequest.md) |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedProductBundleRequest } from 'campfire-typescript-sdk';

const instance: PatchedProductBundleRequest = {
    bundleName,
    bundleDescription,
    stripeProductId,
    combineInvoiceLines,
    lines,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

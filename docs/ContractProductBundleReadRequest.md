# ContractProductBundleReadRequest

Read-only serializer for ContractProductBundle.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sourceBundle** | **number** | Original ProductBundle template this was created from | [optional] [default to undefined]
**totalAmount** | **number** | Total amount to be allocated across products | [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { ContractProductBundleReadRequest } from 'campfire-typescript-sdk';

const instance: ContractProductBundleReadRequest = {
    sourceBundle,
    totalAmount,
    currency,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

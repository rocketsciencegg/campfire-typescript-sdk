# ContractProductBundleLineUpdateRequest

Serializer for updating individual line amounts.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**product** | **number** | Product ID | [default to undefined]
**amount** | **number** | New dollar amount for this product allocation | [default to undefined]

## Example

```typescript
import { ContractProductBundleLineUpdateRequest } from 'campfire-typescript-sdk';

const instance: ContractProductBundleLineUpdateRequest = {
    product,
    amount,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

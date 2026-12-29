# TierPriceOverrideRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tier** | **number** |  | [default to undefined]
**contract** | **number** |  | [default to undefined]
**price** | [**TierPriceOverridePrice**](TierPriceOverridePrice.md) |  | [optional] [default to undefined]
**percentage** | **number** | Override percentage for this contract+tier (percentage-based pricing) | [optional] [default to undefined]
**source** | [**TierPriceOverrideSourceEnum**](TierPriceOverrideSourceEnum.md) |  | [optional] [default to undefined]
**integrationName** | **string** |  | [optional] [default to undefined]
**externalReference** | **string** |  | [optional] [default to undefined]
**notes** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { TierPriceOverrideRequest } from 'campfire-typescript-sdk';

const instance: TierPriceOverrideRequest = {
    tier,
    contract,
    price,
    percentage,
    source,
    integrationName,
    externalReference,
    notes,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

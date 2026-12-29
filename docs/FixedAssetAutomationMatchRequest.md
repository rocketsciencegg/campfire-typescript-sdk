# FixedAssetAutomationMatchRequest

Serializer for pending asset matches in review queue

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | **number** |  | [default to undefined]
**proposedName** | **string** |  | [default to undefined]
**proposedAssetClass** | **number** |  | [default to undefined]
**proposedInitialValue** | **number** |  | [default to undefined]
**proposedSalvageValue** | **number** |  | [optional] [default to undefined]
**proposedPurchaseDate** | **string** |  | [default to undefined]
**proposedDepreciationStartDate** | **string** |  | [default to undefined]
**proposedDepartment** | **number** |  | [optional] [default to undefined]
**proposedVendor** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { FixedAssetAutomationMatchRequest } from 'campfire-typescript-sdk';

const instance: FixedAssetAutomationMatchRequest = {
    rule,
    proposedName,
    proposedAssetClass,
    proposedInitialValue,
    proposedSalvageValue,
    proposedPurchaseDate,
    proposedDepreciationStartDate,
    proposedDepartment,
    proposedVendor,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

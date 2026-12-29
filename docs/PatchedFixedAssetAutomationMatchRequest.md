# PatchedFixedAssetAutomationMatchRequest

Serializer for pending asset matches in review queue

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**rule** | **number** |  | [optional] [default to undefined]
**proposedName** | **string** |  | [optional] [default to undefined]
**proposedAssetClass** | **number** |  | [optional] [default to undefined]
**proposedInitialValue** | **number** |  | [optional] [default to undefined]
**proposedSalvageValue** | **number** |  | [optional] [default to undefined]
**proposedPurchaseDate** | **string** |  | [optional] [default to undefined]
**proposedDepreciationStartDate** | **string** |  | [optional] [default to undefined]
**proposedDepartment** | **number** |  | [optional] [default to undefined]
**proposedVendor** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedFixedAssetAutomationMatchRequest } from 'campfire-typescript-sdk';

const instance: PatchedFixedAssetAutomationMatchRequest = {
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

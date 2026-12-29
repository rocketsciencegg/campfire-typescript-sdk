# FixedAssetTransferRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**effectiveDate** | **string** |  | [default to undefined]
**isPartial** | **boolean** |  | [optional] [default to undefined]
**transferAmount** | **number** |  | [optional] [default to undefined]
**transferAccumulatedDepreciation** | **number** |  | [optional] [default to undefined]
**transferPercentage** | **number** |  | [optional] [default to undefined]
**newUsefulLifeMonths** | **number** |  | [optional] [default to undefined]
**newSalvageValue** | **number** |  | [optional] [default to undefined]
**newDepreciationStartDate** | **string** |  | [optional] [default to undefined]
**newDepreciationEndDate** | **string** |  | [optional] [default to undefined]
**memo** | **string** |  | [optional] [default to undefined]
**fixedAsset** | **number** |  | [default to undefined]
**sourceAssetClass** | **number** |  | [default to undefined]
**newAssetClass** | **number** |  | [default to undefined]
**reclassificationJournalEntry** | **number** |  | [optional] [default to undefined]
**catchupDepreciationJournalEntry** | **number** |  | [optional] [default to undefined]
**createdAsset** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { FixedAssetTransferRequest } from 'campfire-typescript-sdk';

const instance: FixedAssetTransferRequest = {
    effectiveDate,
    isPartial,
    transferAmount,
    transferAccumulatedDepreciation,
    transferPercentage,
    newUsefulLifeMonths,
    newSalvageValue,
    newDepreciationStartDate,
    newDepreciationEndDate,
    memo,
    fixedAsset,
    sourceAssetClass,
    newAssetClass,
    reclassificationJournalEntry,
    catchupDepreciationJournalEntry,
    createdAsset,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

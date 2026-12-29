# PatchedFixedAssetRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**depreciations** | [**Array&lt;FixedAssetDepreciationRequest&gt;**](FixedAssetDepreciationRequest.md) |  | [optional] [default to undefined]
**depreciationStartDate** | **string** |  | [optional] [default to undefined]
**depreciationEndDate** | **string** |  | [optional] [default to undefined]
**depreciatedUntil** | **string** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**initialValue** | **number** |  | [optional] [default to undefined]
**salvageValue** | **number** |  | [optional] [default to undefined]
**purchaseDate** | **string** |  | [optional] [default to undefined]
**status** | [**FixedAssetStatusEnum**](FixedAssetStatusEnum.md) |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**isNonDepreciable** | **boolean** |  | [optional] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**assetClass** | **number** |  | [optional] [default to undefined]
**purchaseJournalEntry** | **number** |  | [optional] [default to undefined]
**purchaseTransaction** | **number** |  | [optional] [default to undefined]
**vendor** | **number** |  | [optional] [default to undefined]
**department** | **number** |  | [optional] [default to undefined]
**purchaseTransactions** | **Array&lt;number&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedFixedAssetRequest } from 'campfire-typescript-sdk';

const instance: PatchedFixedAssetRequest = {
    depreciations,
    depreciationStartDate,
    depreciationEndDate,
    depreciatedUntil,
    chatUuid,
    name,
    description,
    currency,
    initialValue,
    salvageValue,
    purchaseDate,
    status,
    tagIds,
    tagGroupIds,
    exchangeRate,
    exchangeRateBook,
    isNonDepreciable,
    chatId,
    entity,
    assetClass,
    purchaseJournalEntry,
    purchaseTransaction,
    vendor,
    department,
    purchaseTransactions,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

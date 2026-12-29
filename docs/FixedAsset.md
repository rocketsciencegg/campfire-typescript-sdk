# FixedAsset


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [readonly] [default to undefined]
**entityName** | **string** |  | [optional] [readonly] [default to undefined]
**entityCurrency** | **string** |  | [optional] [readonly] [default to undefined]
**usefulLife** | **number** |  | [readonly] [default to undefined]
**assetClassUsefulLife** | **number** |  | [optional] [readonly] [default to undefined]
**assetClassName** | **string** |  | [optional] [readonly] [default to undefined]
**assetAccount** | **string** |  | [optional] [readonly] [default to undefined]
**assetAccountName** | **string** |  | [optional] [readonly] [default to undefined]
**depreciationExpenseAccount** | **string** |  | [optional] [readonly] [default to undefined]
**depreciationExpenseAccountName** | **string** |  | [optional] [readonly] [default to undefined]
**accumulatedDepreciationAccount** | **string** |  | [optional] [readonly] [default to undefined]
**accumulatedDepreciationAccountName** | **string** |  | [optional] [readonly] [default to undefined]
**purchaseJournalEntryOrder** | **string** |  | [optional] [readonly] [default to undefined]
**purchaseTransactionId** | **string** |  | [optional] [readonly] [default to undefined]
**vendorName** | **string** |  | [optional] [readonly] [default to undefined]
**vendorCampfireId** | **string** |  | [readonly] [default to undefined]
**departmentName** | **string** |  | [optional] [readonly] [default to undefined]
**tags** | **Array&lt;{ [key: string]: any; }&gt;** |  | [readonly] [default to undefined]
**attachments** | **Array&lt;any&gt;** |  | [readonly] [default to undefined]
**depreciations** | [**Array&lt;FixedAssetDepreciation&gt;**](FixedAssetDepreciation.md) |  | [optional] [default to undefined]
**depreciationStartDate** | **string** |  | [optional] [default to undefined]
**depreciationEndDate** | **string** |  | [optional] [default to undefined]
**disposals** | [**Array&lt;FixedAssetDisposal&gt;**](FixedAssetDisposal.md) |  | [readonly] [default to undefined]
**transfers** | [**Array&lt;FixedAssetTransfer&gt;**](FixedAssetTransfer.md) |  | [readonly] [default to undefined]
**impairments** | [**Array&lt;FixedAssetImpairment&gt;**](FixedAssetImpairment.md) |  | [readonly] [default to undefined]
**netBookValue** | **number** |  | [readonly] [default to undefined]
**impairmentCap** | **number** |  | [readonly] [default to undefined]
**lastModifiedAt** | **string** |  | [optional] [readonly] [default to undefined]
**isDeleted** | **boolean** |  | [optional] [readonly] [default to false]
**deletedAt** | **string** |  | [optional] [readonly] [default to undefined]
**name** | **string** |  | [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**initialValue** | **number** |  | [optional] [default to undefined]
**salvageValue** | **number** |  | [optional] [default to undefined]
**purchaseDate** | **string** |  | [default to undefined]
**createdAt** | **string** |  | [readonly] [default to undefined]
**status** | [**FixedAssetStatusEnum**](FixedAssetStatusEnum.md) |  | [optional] [default to undefined]
**tagIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**tagGroupIds** | **Array&lt;number&gt;** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**isNonDepreciable** | **boolean** |  | [optional] [default to undefined]
**pauseDate** | **string** |  | [readonly] [default to undefined]
**pauseReason** | **string** |  | [readonly] [default to undefined]
**lastResumeDate** | **string** |  | [readonly] [default to undefined]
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
import { FixedAsset } from 'campfire-typescript-sdk';

const instance: FixedAsset = {
    id,
    entityName,
    entityCurrency,
    usefulLife,
    assetClassUsefulLife,
    assetClassName,
    assetAccount,
    assetAccountName,
    depreciationExpenseAccount,
    depreciationExpenseAccountName,
    accumulatedDepreciationAccount,
    accumulatedDepreciationAccountName,
    purchaseJournalEntryOrder,
    purchaseTransactionId,
    vendorName,
    vendorCampfireId,
    departmentName,
    tags,
    attachments,
    depreciations,
    depreciationStartDate,
    depreciationEndDate,
    disposals,
    transfers,
    impairments,
    netBookValue,
    impairmentCap,
    lastModifiedAt,
    isDeleted,
    deletedAt,
    name,
    description,
    currency,
    initialValue,
    salvageValue,
    purchaseDate,
    createdAt,
    status,
    tagIds,
    tagGroupIds,
    exchangeRate,
    exchangeRateBook,
    isNonDepreciable,
    pauseDate,
    pauseReason,
    lastResumeDate,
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

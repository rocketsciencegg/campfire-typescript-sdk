# PatchedChartAccountRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**number** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**name** | **string** |  | [optional] [default to undefined]
**nickname** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**status** | [**Status372Enum**](Status372Enum.md) |  | [optional] [default to undefined]
**accountType** | [**AccountTypeEnum**](AccountTypeEnum.md) |  | [optional] [default to undefined]
**accountSubtype** | [**AccountSubtypeEnum**](AccountSubtypeEnum.md) |  | [optional] [default to undefined]
**accountCashflowClassification** | [**AccountCashflowClassificationEnum**](AccountCashflowClassificationEnum.md) |  | [optional] [default to undefined]
**includeInEliminations** | **boolean** |  | [optional] [default to undefined]
**includeInRevaluations** | **boolean** |  | [optional] [default to undefined]
**_protected** | **boolean** |  | [optional] [default to undefined]
**skipSubledgerValidation** | **boolean** | Allow manual journal entries to post to this AR/AP account, bypassing subledger validation | [optional] [default to undefined]
**includeInApLock** | **boolean** | Follow the AP subledger lock: manual entries to this account or its child accounts dated in a locked period are blocked, and synced plain journal entries (not bills, invoices, memos, payments or recurring entries) post on the next open day | [optional] [default to undefined]
**lastRecomputeBalanceAt** | **string** |  | [optional] [default to undefined]
**lockRecomputeBalanceKey** | **string** |  | [optional] [default to undefined]
**currentBalance** | **number** |  | [optional] [default to undefined]
**currentBalanceBook** | **number** |  | [optional] [default to undefined]
**parent** | **number** |  | [optional] [default to undefined]
**parentBankAccount** | **number** |  | [optional] [default to undefined]
**defaultDepartment** | **number** |  | [optional] [default to undefined]
**defaultTags** | **Array&lt;number&gt;** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedChartAccountRequest } from 'campfire-typescript-sdk';

const instance: PatchedChartAccountRequest = {
    number,
    currency,
    name,
    nickname,
    description,
    status,
    accountType,
    accountSubtype,
    accountCashflowClassification,
    includeInEliminations,
    includeInRevaluations,
    _protected,
    skipSubledgerValidation,
    includeInApLock,
    lastRecomputeBalanceAt,
    lockRecomputeBalanceKey,
    currentBalance,
    currentBalanceBook,
    parent,
    parentBankAccount,
    defaultDepartment,
    defaultTags,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# PatchedAccountingDebitMemoRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**lines** | [**Array&lt;AccountingDebitMemoLineRequest&gt;**](AccountingDebitMemoLineRequest.md) |  | [optional] [default to undefined]
**purchaseOrder** | **number** |  | [optional] [default to undefined]
**debitMemoNumber** | **string** |  | [optional] [default to undefined]
**migratedJournalId** | **number** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**debitMemoDate** | **string** |  | [optional] [default to undefined]
**appliedDate** | **string** |  | [optional] [default to undefined]
**messageOnDebitMemo** | **string** |  | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**totalAmount** | **number** | Sum of all line item amounts | [optional] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**taxBehavior** | [**TaxBehaviorEnum**](TaxBehaviorEnum.md) |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**vendor** | **number** |  | [optional] [default to undefined]
**debitAccount** | **number** |  | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedAccountingDebitMemoRequest } from 'campfire-typescript-sdk';

const instance: PatchedAccountingDebitMemoRequest = {
    lines,
    purchaseOrder,
    debitMemoNumber,
    migratedJournalId,
    chatUuid,
    refNumber,
    debitMemoDate,
    appliedDate,
    messageOnDebitMemo,
    sourceId,
    source,
    currency,
    exchangeRate,
    exchangeRateBook,
    totalAmount,
    chatId,
    taxBehavior,
    entity,
    vendor,
    debitAccount,
    journalEntry,
    voidedJournalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

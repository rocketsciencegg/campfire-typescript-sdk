# PatchedAccountingBillRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**lines** | [**Array&lt;AccountingBillLineRequest&gt;**](AccountingBillLineRequest.md) |  | [optional] [default to undefined]
**purchaseOrder** | **number** |  | [optional] [default to undefined]
**itemDate** | **string** |  | [optional] [default to undefined]
**migratedJournalId** | **number** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**csvUploadRunId** | **number** | Upload run to record this row against; must be one of your own runs. Ignored on update. | [optional] [default to undefined]
**csvUploadRowNumber** | **number** | Spreadsheet row this document starts on (the header is row 1), recorded with it. Ignored on update. | [optional] [default to undefined]
**mailingAddress** | **string** |  | [optional] [default to undefined]
**terms** | [**TermsEnum**](TermsEnum.md) |  | [optional] [default to undefined]
**billNumber** | **string** |  | [optional] [default to undefined]
**billDate** | **string** |  | [optional] [default to undefined]
**dueDate** | **string** |  | [optional] [default to undefined]
**paidDate** | **string** |  | [optional] [default to undefined]
**messageOnBill** | **string** |  | [optional] [default to undefined]
**itaAllocationNumber** | **string** |  | [optional] [default to undefined]
**itaBillType** | [**ItaBillTypeEnum**](ItaBillTypeEnum.md) | Israel tax compliance: bill classification type  * &#x60;other&#x60; - Other * &#x60;equipment&#x60; - Equipment | [optional] [default to undefined]
**sourceId** | **string** |  | [optional] [default to undefined]
**source** | **string** |  | [optional] [default to undefined]
**sourceBillData** | **any** |  | [optional] [default to undefined]
**externalRampId** | **string** |  | [optional] [default to undefined]
**paymentStatus** | [**AccountingBillPaymentStatusEnum**](AccountingBillPaymentStatusEnum.md) |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**originSettlementAmount** | **number** |  | [optional] [default to undefined]
**originSettlementCurrency** | **string** |  | [optional] [default to undefined]
**originFxRate** | **number** |  | [optional] [default to undefined]
**taxBehavior** | [**TaxBehaviorEnum**](TaxBehaviorEnum.md) |  | [optional] [default to undefined]
**billType** | [**BillTypeEnum**](BillTypeEnum.md) |  | [optional] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**vendor** | **number** |  | [optional] [default to undefined]
**paymentTerm** | **number** | Payment term for this bill | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]
**sourceFile** | **number** |  | [optional] [default to undefined]
**taxRate** | **number** |  | [optional] [default to undefined]
**apAccount** | **number** | Accounts Payable account for this bill | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedAccountingBillRequest } from 'campfire-typescript-sdk';

const instance: PatchedAccountingBillRequest = {
    lines,
    purchaseOrder,
    itemDate,
    migratedJournalId,
    chatUuid,
    csvUploadRunId,
    csvUploadRowNumber,
    mailingAddress,
    terms,
    billNumber,
    billDate,
    dueDate,
    paidDate,
    messageOnBill,
    itaAllocationNumber,
    itaBillType,
    sourceId,
    source,
    sourceBillData,
    externalRampId,
    paymentStatus,
    currency,
    exchangeRate,
    exchangeRateBook,
    originSettlementAmount,
    originSettlementCurrency,
    originFxRate,
    taxBehavior,
    billType,
    chatId,
    entity,
    vendor,
    paymentTerm,
    journalEntry,
    sourceFile,
    taxRate,
    apAccount,
    voidedJournalEntry,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

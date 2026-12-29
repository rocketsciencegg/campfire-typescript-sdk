# PatchedAccountingCreditMemoRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**lines** | [**Array&lt;AccountingCreditMemoLineRequest&gt;**](AccountingCreditMemoLineRequest.md) |  | [optional] [default to undefined]
**revenueContract** | **number** | Revenue contract to link this credit memo to at creation. | [optional] [default to undefined]
**creditMemoNumber** | **string** |  | [optional] [default to undefined]
**migratedJournalId** | **number** |  | [optional] [default to undefined]
**chatUuid** | **string** |  | [optional] [default to undefined]
**creditMemoType** | [**CreditMemoTypeEnum**](CreditMemoTypeEnum.md) |  | [optional] [default to undefined]
**refNumber** | **string** |  | [optional] [default to undefined]
**creditMemoDate** | **string** |  | [optional] [default to undefined]
**appliedDate** | **string** |  | [optional] [default to undefined]
**messageOnCreditMemo** | **string** |  | [optional] [default to undefined]
**currency** | **string** |  | [optional] [default to undefined]
**exchangeRate** | **number** |  | [optional] [default to undefined]
**exchangeRateBook** | **number** |  | [optional] [default to undefined]
**lastSentAt** | **string** |  | [optional] [default to undefined]
**excludeFromTaxConnection** | **boolean** | When true, no tax is calculated through, and no transaction is created in, the entity\&#39;s tax connection for this credit memo. Set at creation; cannot be changed. | [optional] [default to undefined]
**integrationId** | **string** |  | [optional] [default to undefined]
**integrationContext** | **any** |  | [optional] [default to undefined]
**vatNumber** | **string** |  | [optional] [default to undefined]
**billingAddressee** | **string** |  | [optional] [default to undefined]
**billingAddress** | **string** |  | [optional] [default to undefined]
**shippingAddressee** | **string** |  | [optional] [default to undefined]
**shippingAddress** | **string** |  | [optional] [default to undefined]
**purchaseOrderNumber** | **string** |  | [optional] [default to undefined]
**totalAmount** | **number** | Sum of all line item amounts | [optional] [default to undefined]
**chatId** | **number** |  | [optional] [default to undefined]
**entity** | **number** |  | [optional] [default to undefined]
**client** | **number** |  | [optional] [default to undefined]
**creditAccount** | **number** |  | [optional] [default to undefined]
**journalEntry** | **number** |  | [optional] [default to undefined]
**contract** | **number** |  | [optional] [default to undefined]
**voidedJournalEntry** | **number** |  | [optional] [default to undefined]
**anrokConnection** | **number** |  | [optional] [default to undefined]
**avalaraConnection** | **number** |  | [optional] [default to undefined]
**sphereConnection** | **number** |  | [optional] [default to undefined]

## Example

```typescript
import { PatchedAccountingCreditMemoRequest } from 'campfire-typescript-sdk';

const instance: PatchedAccountingCreditMemoRequest = {
    lines,
    revenueContract,
    creditMemoNumber,
    migratedJournalId,
    chatUuid,
    creditMemoType,
    refNumber,
    creditMemoDate,
    appliedDate,
    messageOnCreditMemo,
    currency,
    exchangeRate,
    exchangeRateBook,
    lastSentAt,
    excludeFromTaxConnection,
    integrationId,
    integrationContext,
    vatNumber,
    billingAddressee,
    billingAddress,
    shippingAddressee,
    shippingAddress,
    purchaseOrderNumber,
    totalAmount,
    chatId,
    entity,
    client,
    creditAccount,
    journalEntry,
    contract,
    voidedJournalEntry,
    anrokConnection,
    avalaraConnection,
    sphereConnection,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
